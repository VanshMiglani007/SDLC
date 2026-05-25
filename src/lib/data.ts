import { supabase } from "@/lib/supabase/client";
import type { ActivityLog, AiOutput, Project, ProjectFile } from "@/lib/supabase/types";

export async function fetchProjects(userId: string) {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as Project[];
}

export async function createProject(project: Omit<Project, "id" | "created_at">) {
  const { data, error } = await supabase.from("projects").insert(project).select();
  if (error) {
    throw error;
  }
  return (data?.[0] ?? null) as Project | null;
}

export async function fetchProjectFiles(projectId: string) {
  const { data, error } = await supabase
    .from("project_files")
    .select("*")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as ProjectFile[];
}

export async function logActivity(entry: Omit<ActivityLog, "id" | "created_at">) {
  const { error } = await supabase.from("activity_logs").insert(entry);
  if (error) {
    throw error;
  }
}

export async function saveAiOutput(output: Omit<AiOutput, "id" | "created_at">) {
  const { error } = await supabase.from("ai_outputs").insert(output);
  if (error) {
    throw error;
  }
}
