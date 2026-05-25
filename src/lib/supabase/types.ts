export type ProjectStatus = "draft" | "active" | "archived";

export type Project = {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  category: string | null;
  tech_stack: string[] | null;
  status: ProjectStatus;
  created_at: string;
};

export type ProjectFile = {
  id: string;
  project_id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
};

export type AiOutput = {
  id: string;
  project_id: string;
  type:
    | "analysis"
    | "documentation"
    | "tests"
    | "review"
    | "bugs"
    | "report";
  content: string;
  created_at: string;
};

export type ActivityLog = {
  id: string;
  project_id: string | null;
  message: string;
  created_at: string;
};
