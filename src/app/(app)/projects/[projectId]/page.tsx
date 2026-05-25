"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import UploadPanel from "@/components/uploads/UploadPanel";
import { useAuth } from "@/components/auth/AuthProvider";
import { supabase } from "@/lib/supabase/client";
import { requestAiOutput } from "@/lib/ai/client";
import type { AiOutput, Project, ProjectFile } from "@/lib/supabase/types";

const aiActions = [
  { key: "analysis", label: "Run requirement analysis" },
  { key: "documentation", label: "Generate documentation" },
  { key: "tests", label: "Generate test cases" },
  { key: "review", label: "Run code review" },
  { key: "bugs", label: "Predict bugs" },
] as const;

export default function ProjectDetailPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params.projectId;
  const { session } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [outputs, setOutputs] = useState<AiOutput[]>([]);
  const [requirements, setRequirements] = useState("");
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const promptContext = useMemo(() => {
    return `Project: ${project?.name ?? ""}\nDescription: ${
      project?.description ?? ""
    }\nRequirements:\n${requirements}`;
  }, [project, requirements]);

  const loadProject = async () => {
    setLoading(true);
    const [projectResult, fileResult, outputResult] = await Promise.all([
      supabase.from("projects").select("*").eq("id", projectId).single(),
      supabase
        .from("project_files")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false }),
      supabase
        .from("ai_outputs")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

    if (projectResult.data) {
      setProject(projectResult.data as Project);
    }
    setFiles((fileResult.data ?? []) as ProjectFile[]);
    setOutputs((outputResult.data ?? []) as AiOutput[]);
    setLoading(false);
  };

  useEffect(() => {
    if (projectId) {
      loadProject();
    }
  }, [projectId]);

  const handleRun = async (type: (typeof aiActions)[number]["key"]) => {
    if (!session?.user.id) {
      return;
    }

    setRunning(type);
    setMessage(null);

    try {
      const output = await requestAiOutput(type, promptContext);
      await supabase.from("ai_outputs").insert({
        project_id: projectId,
        type,
        content: output,
      });
      await supabase.from("activity_logs").insert({
        project_id: projectId,
        message: `AI ${type} run completed`,
      });
      await loadProject();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "AI request failed";
      setMessage(errorMessage);
    } finally {
      setRunning(null);
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-400">Loading project...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <h2 className="text-2xl font-semibold text-white">
          {project?.name ?? "Project"}
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          {project?.description ?? "No description"}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
          {(project?.tech_stack ?? []).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-700/70 px-3 py-1"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white">Requirements</h3>
          <p className="mt-2 text-sm text-slate-400">
            Paste key requirements or user stories to guide AI outputs.
          </p>
          <textarea
            className="mt-4 min-h-[140px] w-full rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
            placeholder="Describe features, flows, edge cases, and constraints..."
            value={requirements}
            onChange={(event) => setRequirements(event.target.value)}
          />
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {aiActions.map((action) => (
              <button
                key={action.key}
                className="rounded-2xl border border-slate-700/70 px-4 py-2 text-xs text-white hover:border-white"
                onClick={() => handleRun(action.key)}
                disabled={running === action.key}
              >
                {running === action.key ? "Running..." : action.label}
              </button>
            ))}
          </div>
          {message && <p className="mt-3 text-xs text-orange-300">{message}</p>}
        </div>

        <UploadPanel projectId={projectId} onUploaded={loadProject} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white">Uploaded files</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            {files.length === 0 ? (
              <p className="text-slate-500">No files uploaded yet.</p>
            ) : (
              files.map((file) => (
                <div
                  key={file.id}
                  className="rounded-2xl border border-slate-800/70 bg-slate-900/40 px-4 py-3"
                >
                  <p className="text-white">{file.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {(file.size / 1024).toFixed(1)} KB · {file.type || "file"}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-white">Latest AI outputs</h3>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            {outputs.length === 0 ? (
              <p className="text-slate-500">No AI outputs generated yet.</p>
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
    </div>
  );
}
