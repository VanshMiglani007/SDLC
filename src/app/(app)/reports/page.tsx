"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import ProjectSelect from "@/components/projects/ProjectSelect";
import { supabase } from "@/lib/supabase/client";
import type { AiOutput, Project } from "@/lib/supabase/types";

export default function ReportsPage() {
  const { session } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState("");
  const [outputs, setOutputs] = useState<AiOutput[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProjects = async () => {
      if (!session?.user.id) {
        return;
      }
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });
      setProjects((data ?? []) as Project[]);
    };

    loadProjects();
  }, [session?.user.id]);

  useEffect(() => {
    const loadOutputs = async () => {
      if (!projectId) {
        setOutputs([]);
        return;
      }

      const { data } = await supabase
        .from("ai_outputs")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false });
      setOutputs((data ?? []) as AiOutput[]);
    };

    loadOutputs();
  }, [projectId]);

  const handleExport = async (format: "pdf" | "csv") => {
    if (!projectId) {
      return;
    }

    setLoading(true);
    const project = projects.find((item) => item.id === projectId);
    const title = project?.name ? `${project.name}-report` : "ai-sdlc-report";
    const sections = outputs.map(
      (output) => `${output.type.toUpperCase()}\n${output.content}`
    );

    const response = await fetch("/api/reports/export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        format,
        sections,
      }),
    });

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${title}.${format}`;
    anchor.click();
    window.URL.revokeObjectURL(url);

    await supabase.from("activity_logs").insert({
      project_id: projectId,
      message: `Report exported (${format.toUpperCase()})`,
    });

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Reports center
        </p>
        <h2 className="text-2xl font-semibold text-white">
          Export AI reports
        </h2>
      </div>

      <div className="glass rounded-3xl p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <ProjectSelect
            projects={projects}
            value={projectId}
            onChange={setProjectId}
          />
          <button
            className="rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-400"
            onClick={() => handleExport("pdf")}
            disabled={loading}
          >
            Export PDF
          </button>
          <button
            className="rounded-full border border-slate-600 px-4 py-3 text-sm text-slate-100 hover:border-white"
            onClick={() => handleExport("csv")}
            disabled={loading}
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="glass rounded-3xl p-6">
        <h3 className="text-lg font-semibold text-white">Report contents</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          {outputs.length === 0 ? (
            <p className="text-slate-500">No AI outputs yet.</p>
          ) : (
            outputs.map((output) => (
              <div
                key={output.id}
                className="rounded-2xl border border-slate-800/70 bg-slate-900/40 px-4 py-3"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {output.type}
                </p>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-100">
                  {output.content}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
