import type { Project } from "@/lib/supabase/types";

export default function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <div className="glass rounded-3xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{project.name}</h3>
          <p className="mt-1 text-sm text-slate-400">
            {project.description ?? "No description"}
          </p>
        </div>
        <span className="rounded-full border border-slate-700/70 px-3 py-1 text-xs text-slate-300">
          {project.status}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
        {(project.tech_stack ?? []).length === 0 ? (
          <span>Tech stack not set</span>
        ) : (
          project.tech_stack?.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-700/70 px-3 py-1"
            >
              {tech}
            </span>
          ))
        )}
      </div>
      <button
        className="mt-4 rounded-full border border-slate-600/70 px-4 py-2 text-xs text-white hover:border-white"
        onClick={onOpen}
      >
        Open project
      </button>
    </div>
  );
}
