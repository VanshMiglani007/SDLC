"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { isSupabaseConfigured } from "@/lib/supabase/client";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/projects", label: "Projects" },
  { href: "/docs", label: "Documentation" },
  { href: "/tests", label: "Test Lab" },
  { href: "/reports", label: "Reports" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuth();

  return (
    <div className="min-h-screen bg-grid">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-col gap-6 border-r border-slate-800/70 bg-slate-950/70 px-6 py-8 text-slate-200 lg:flex">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400 text-sm font-semibold text-slate-950">
              AI
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                AI SDLC
              </p>
              <p className="text-base font-semibold text-white">Assistant</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-2xl px-4 py-2 transition hover:bg-slate-800/60 ${
                  pathname.startsWith(item.href)
                    ? "bg-slate-800/80 text-white"
                    : "text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            className="mt-auto rounded-2xl border border-slate-700/70 px-4 py-2 text-sm text-slate-200 hover:border-slate-400"
            onClick={async () => {
              await signOut();
              router.push("/");
            }}
          >
            Sign out
          </button>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-slate-800/70 bg-slate-950/60 px-6 py-5 text-slate-100">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Workspace
              </p>
              <h1 className="text-lg font-semibold">AI SDLC Command</h1>
            </div>
            <button
              className="rounded-full border border-slate-700/70 px-4 py-2 text-xs text-slate-200 hover:border-white"
              onClick={() => router.push("/projects")}
            >
              New project
            </button>
          </header>
          <main className="flex-1 px-6 py-8 text-slate-100">
            {!isSupabaseConfigured && (
              <div className="mb-6 rounded-2xl border border-orange-500/40 bg-orange-500/10 px-4 py-3 text-xs text-orange-200">
                Supabase is not configured. Update .env.local with your Supabase
                URL and anon key to enable auth, database, and storage.
              </div>
            )}
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
