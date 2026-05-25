"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import ProjectSelect from "@/components/projects/ProjectSelect";
import { supabase } from "@/lib/supabase/client";
import { requestAiOutput } from "@/lib/ai/client";
import type { Project } from "@/lib/supabase/types";

export default function TestsPage() {
  const { session } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState("");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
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

  const handleGenerate = async () => {
    if (!projectId) {
      return;
    }

    setLoading(true);
    const outputText = await requestAiOutput(
      "tests",
      `Project ID: ${projectId}\nNotes:\n${notes}`
    );
    setOutput(outputText);

    await supabase.from("ai_outputs").insert({
      project_id: projectId,
      type: "tests",
      content: outputText,
    });
    await supabase.from("activity_logs").insert({
      project_id: projectId,
      message: "Test cases generated",
    });

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Test lab
        </p>
        <h2 className="text-2xl font-semibold text-white">
          Generate full test coverage
        </h2>
      </div>

      <div className="glass rounded-3xl p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <ProjectSelect
            projects={projects}
            value={projectId}
            onChange={setProjectId}
          />
          <button
            className="rounded-full bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-300"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate test cases"}
          </button>
        </div>
        <textarea
          className="mt-4 min-h-[160px] w-full rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          placeholder="Add flows or requirements to tailor the tests..."
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </div>

      <div className="glass rounded-3xl p-6">
        <h3 className="text-lg font-semibold text-white">Generated tests</h3>
        <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-200">
          {output || "Run the generator to see test cases here."}
        </pre>
      </div>
    </div>
  );
}
