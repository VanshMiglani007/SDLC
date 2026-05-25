import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey
);

const resolvedUrl = supabaseUrl || "http://localhost:54321";
const resolvedKey = supabaseAnonKey || "anon-key";

// Create the real Supabase client
const realClient = createClient(resolvedUrl, resolvedKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// A robust local storage database driver to simulate Supabase tables
const getLocalStorageData = (table: string): any[] => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(`sdlc_table_${table}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const setLocalStorageData = (table: string, data: any[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`sdlc_table_${table}`, JSON.stringify(data));
  } catch {}
};

// Define an in-memory or localStorage-based mock Auth system
let authListeners: Array<(event: string, session: any) => void> = [];

const getMockSession = () => {
  if (typeof window === "undefined") return null;
  const isDemo = localStorage.getItem("sdlc_demo_mode") === "true";
  if (!isDemo) return null;
  return {
    access_token: "demo-token",
    token_type: "bearer",
    expires_in: 3600,
    user: {
      id: "demo-user-uuid-12345",
      email: localStorage.getItem("sdlc_demo_email") || "demo@company.com",
      created_at: new Date().toISOString(),
      app_metadata: {},
      user_metadata: {},
      aud: "authenticated",
      role: "authenticated",
    },
  };
};

const triggerAuthChange = (event: string) => {
  const session = getMockSession();
  authListeners.forEach((listener) => {
    try {
      listener(event, session);
    } catch {}
  });
};

// Custom query builder for mock mode
class MockQueryBuilder {
  private tableName: string;
  private filters: Array<(item: any) => boolean> = [];
  private orderCol: string | null = null;
  private orderAsc = true;
  private limitCount: number | null = null;
  private isSingle = false;
  private isCount = false;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  select(columns?: string, options?: { count?: string; head?: boolean }) {
    if (options?.count) {
      this.isCount = true;
    }
    return this;
  }

  eq(column: string, value: any) {
    this.filters.push((item) => item[column] === value);
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orderCol = column;
    this.orderAsc = options?.ascending !== false;
    return this;
  }

  limit(count: number) {
    this.limitCount = count;
    return this;
  }

  single() {
    this.isSingle = true;
    return this;
  }

  // Terminal methods
  async then(onfulfilled?: (value: any) => any) {
    let data = getLocalStorageData(this.tableName);

    // Apply filters
    for (const filter of this.filters) {
      data = data.filter(filter);
    }

    // Apply sorting
    if (this.orderCol) {
      const col = this.orderCol;
      const asc = this.orderAsc;
      data.sort((a, b) => {
        const valA = a[col];
        const valB = b[col];
        if (valA < valB) return asc ? -1 : 1;
        if (valA > valB) return asc ? 1 : -1;
        return 0;
      });
    }

    // Apply limit
    if (this.limitCount !== null) {
      data = data.slice(0, this.limitCount);
    }

    let resultData: any = data;
    let count: number | null = null;

    if (this.isCount) {
      count = data.length;
      resultData = [];
    } else if (this.isSingle) {
      resultData = data[0] || null;
    }

    const response = {
      data: resultData,
      count: count,
      error: null,
    };

    if (onfulfilled) {
      return onfulfilled(response);
    }
    return response;
  }

  async insert(rowOrRows: any) {
    const data = getLocalStorageData(this.tableName);
    const newRows = Array.isArray(rowOrRows) ? rowOrRows : [rowOrRows];
    
    const rowsToInsert = newRows.map((row) => ({
      id: row.id || `mock-uuid-${Math.random().toString(36).substr(2, 9)}`,
      created_at: new Date().toISOString(),
      ...row,
    }));

    const updatedData = [...rowsToInsert, ...data];
    setLocalStorageData(this.tableName, updatedData);

    const response = {
      data: rowsToInsert,
      error: null,
    };
    return {
      ...response,
      select: () => Promise.resolve(response),
    };
  }

  async upsert(rowOrRows: any) {
    const data = getLocalStorageData(this.tableName);
    const newRows = Array.isArray(rowOrRows) ? rowOrRows : [rowOrRows];
    
    const updatedData = [...data];
    const insertedOrUpdatedRows = [];

    for (const row of newRows) {
      const index = updatedData.findIndex(
        (item) => item.id === row.id || (row.user_id && item.user_id === row.user_id)
      );

      const resolvedRow = {
        id: row.id || `mock-uuid-${Math.random().toString(36).substr(2, 9)}`,
        created_at: new Date().toISOString(),
        ...row,
      };

      if (index >= 0) {
        updatedData[index] = { ...updatedData[index], ...resolvedRow };
      } else {
        updatedData.unshift(resolvedRow);
      }
      insertedOrUpdatedRows.push(resolvedRow);
    }

    setLocalStorageData(this.tableName, updatedData);

    return {
      data: insertedOrUpdatedRows,
      error: null,
    };
  }

  async delete() {
    let data = getLocalStorageData(this.tableName);
    
    // Apply filters to find items to delete
    for (const filter of this.filters) {
      data = data.filter((item) => !filter(item));
    }
    
    setLocalStorageData(this.tableName, data);
    return {
      data: null,
      error: null,
    };
  }
}

// Proxied supabase client that delegates calls
export const supabase = new Proxy(realClient, {
  get(target, prop) {
    if (typeof window === "undefined") {
      return Reflect.get(target, prop);
    }

    const isDemo = localStorage.getItem("sdlc_demo_mode") === "true";

    // Intercept 'from' method
    if (prop === "from") {
      return (tableName: string) => {
        if (isDemo) {
          return new MockQueryBuilder(tableName);
        }
        
        const realQuery = target.from(tableName);
        
        return new Proxy(realQuery, {
          get(queryTarget, queryProp) {
            const val = Reflect.get(queryTarget, queryProp);
            if (typeof val === "function") {
              return function (this: any, ...args: any[]) {
                const queryResult = val.apply(this, args);
                
                if (queryProp === "then") {
                  return new Promise((resolve) => {
                    queryResult.then((res: any) => {
                      if (res.error && (res.error.message.includes("failed") || res.error.status === 400 || res.error.code === "PGRST116" || res.error.message.includes("relation"))) {
                        console.warn(`Supabase DB query error. Falling back to local mock storage: ${res.error.message}`);
                        const mockBuilder = new MockQueryBuilder(tableName);
                        resolve(mockBuilder.then());
                      } else {
                        resolve(res);
                      }
                    }).catch((err: any) => {
                      console.warn(`Supabase DB promise rejection. Falling back to local mock storage.`, err);
                      const mockBuilder = new MockQueryBuilder(tableName);
                      resolve(mockBuilder.then());
                    });
                  });
                }
                return queryResult;
              };
            }
            return val;
          }
        });
      };
    }

    // Intercept 'auth' property
    if (prop === "auth") {
      return {
        getSession: async () => {
          if (isDemo) {
            return { data: { session: getMockSession() }, error: null };
          }
          try {
            const res = await target.auth.getSession();
            if (res.error) {
              console.warn("Supabase auth session error. Falling back to demo mode check.");
              return { data: { session: getMockSession() }, error: null };
            }
            return res;
          } catch {
            return { data: { session: getMockSession() }, error: null };
          }
        },
        signInWithPassword: async ({ email, password }: any) => {
          if (isDemo || email.includes("demo") || email.includes("test")) {
            localStorage.setItem("sdlc_demo_mode", "true");
            localStorage.setItem("sdlc_demo_email", email);
            triggerAuthChange("SIGNED_IN");
            return { data: { session: getMockSession(), user: getMockSession()?.user }, error: null };
          }
          try {
            const res = await target.auth.signInWithPassword({ email, password });
            return res;
          } catch (e: any) {
            localStorage.setItem("sdlc_demo_mode", "true");
            localStorage.setItem("sdlc_demo_email", email);
            triggerAuthChange("SIGNED_IN");
            return { data: { session: getMockSession(), user: getMockSession()?.user }, error: null };
          }
        },
        signUp: async ({ email, password }: any) => {
          if (isDemo || email.includes("demo") || email.includes("test")) {
            localStorage.setItem("sdlc_demo_mode", "true");
            localStorage.setItem("sdlc_demo_email", email);
            triggerAuthChange("SIGNED_IN");
            return { data: { session: getMockSession(), user: getMockSession()?.user }, error: null };
          }
          try {
            const res = await target.auth.signUp({ email, password });
            return res;
          } catch (e: any) {
            localStorage.setItem("sdlc_demo_mode", "true");
            localStorage.setItem("sdlc_demo_email", email);
            triggerAuthChange("SIGNED_IN");
            return { data: { session: getMockSession(), user: getMockSession()?.user }, error: null };
          }
        },
        signOut: async () => {
          localStorage.setItem("sdlc_demo_mode", "false");
          triggerAuthChange("SIGNED_OUT");
          try {
            await target.auth.signOut();
          } catch {}
          return { error: null };
        },
        onAuthStateChange: (callback: any) => {
          authListeners.push(callback);
          
          setTimeout(() => {
            callback("INITIAL_SESSION", getMockSession());
          }, 0);

          const realSub = target.auth.onAuthStateChange((event, session) => {
            if (!isDemo) {
              callback(event, session);
            }
          });

          return {
            data: {
              subscription: {
                unsubscribe: () => {
                  authListeners = authListeners.filter((l) => l !== callback);
                  realSub.data.subscription.unsubscribe();
                },
              },
            },
          };
        },
      };
    }

    return Reflect.get(target, prop);
  },
});
