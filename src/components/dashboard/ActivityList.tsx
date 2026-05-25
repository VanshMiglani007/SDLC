import type { ActivityLog } from "@/lib/supabase/types";

export default function ActivityList({ logs }: { logs: ActivityLog[] }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">AI activity</h3>
        <span className="text-xs text-slate-400">Latest 8</span>
      </div>
      <div className="mt-4 space-y-3 text-sm text-slate-300">
        {logs.length === 0 ? (
          <p className="text-sm text-slate-500">
            No activity logged yet.
          </p>
        ) : (
          logs.slice(0, 8).map((log) => (
            <div
              key={log.id}
              className="rounded-2xl border border-slate-800/70 bg-slate-900/40 px-4 py-3"
            >
              <p className="text-white">{log.message}</p>
              <p className="mt-1 text-xs text-slate-500">
                {new Date(log.created_at).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
