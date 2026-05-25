"use client";

import { useState } from "react";
import type { ProjectStatus } from "@/lib/supabase/types";

export type ProjectFormValues = {
  name: string;
  description: string;
  category: string;
  techStack: string;
  status: ProjectStatus;
};

export default function ProjectForm({
  onSubmit,
  loading,
}: {
  onSubmit: (values: ProjectFormValues) => void;
  loading: boolean;
}) {
  const [values, setValues] = useState<ProjectFormValues>({
    name: "",
    description: "",
    category: "",
    techStack: "",
    status: "active",
  });

  return (
    <form
      className="glass grid gap-4 rounded-3xl p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(values);
      }}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <input
          className="rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          placeholder="Project name"
          value={values.name}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, name: event.target.value }))
          }
          required
        />
        <input
          className="rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          placeholder="Category (e.g. SaaS, Mobile)"
          value={values.category}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, category: event.target.value }))
          }
        />
      </div>
      <textarea
        className="min-h-[110px] rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
        placeholder="Project description"
        value={values.description}
        onChange={(event) =>
          setValues((prev) => ({ ...prev, description: event.target.value }))
        }
      />
      <div className="grid gap-3 md:grid-cols-2">
        <input
          className="rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          placeholder="Tech stack (comma separated)"
          value={values.techStack}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, techStack: event.target.value }))
          }
        />
        <select
          className="rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          value={values.status}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              status: event.target.value as ProjectStatus,
            }))
          }
        >
          <option value="active">Active</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      <button
        className="rounded-full bg-teal-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-teal-300"
        type="submit"
        disabled={loading}
      >
        {loading ? "Saving..." : "Create project"}
      </button>
    </form>
  );
}
