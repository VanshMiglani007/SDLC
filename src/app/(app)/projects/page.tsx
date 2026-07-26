"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProjectForm, {
  type ProjectFormValues,
} from "@/components/projects/ProjectForm";
import ProjectCard from "@/components/projects/ProjectCard";
import { useAuth } from "@/components/auth/AuthProvider";
import { supabase } from "@/lib/supabase/client";
import type { Project } from "@/lib/supabase/types";

export default function ProjectsPage() {
  const router = useRouter();
  const { session } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchProjects = async () => {
    const userId = session?.user.id;
    if (!userId) {
      setProjects([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setProjects((data ?? []) as Project[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, [session?.user.id]);

  const handleCreate = async (values: ProjectFormValues) => {
    if (!session?.user.id) {
      return;
    }

    setSaving(true);
    setMessage(null);

    const techStack = values.techStack
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const { error } = await supabase.from("projects").insert({
      user_id: session.user.id,
      name: values.name,
      description: values.description,
      category: values.category,
      tech_stack: techStack,
      status: values.status,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Project created.");
      await fetchProjects();
    }

    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Project creation
          </p>
          <h2 className="text-2xl font-semibold text-white">
            Build your SDLC workspace
          </h2>
        </div>
      </div>

      <ProjectForm onSubmit={handleCreate} loading={saving} />
      {message && <p className="text-sm text-teal-300">{message}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {loading ? (
          <p className="text-sm text-slate-400">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-sm text-slate-400">
            No projects yet. Create your first project above.
          </p>
        ) : (
          projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => router.push(`/projects/${project.id}`)}
            />
          ))
        )}
      </div>
    </div>
  );
}
