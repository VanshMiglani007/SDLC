"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import StatCard from "@/components/dashboard/StatCard";
import ActivityList from "@/components/dashboard/ActivityList";
import EmptyState from "@/components/layout/EmptyState";
import { supabase } from "@/lib/supabase/client";
import type { ActivityLog } from "@/lib/supabase/types";

export default function DashboardPage() {
  const { session } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    projects: 0,
    files: 0,
    aiRuns: 0,
  });
  const [activity, setActivity] = useState<ActivityLog[]>([]);

  useEffect(() => {
    const loadStats = async () => {
      if (!session?.user.id) {
        return;
      }

      setLoading(true);

      const [projectsResult, filesResult, aiResult, activityResult] =
        await Promise.all([
          supabase
            .from("projects")
            .select("id", { count: "exact", head: true })
            .eq("user_id", session.user.id),
          supabase
            .from("project_files")
            .select("id", { count: "exact", head: true }),
          supabase
            .from("ai_outputs")
            .select("id", { count: "exact", head: true }),
          supabase
            .from("activity_logs")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(8),
        ]);

      setStats({
        projects: projectsResult.count ?? 0,
        files: filesResult.count ?? 0,
        aiRuns: aiResult.count ?? 0,
      });

      setActivity((activityResult.data ?? []) as ActivityLog[]);
      setLoading(false);
    };

    loadStats();
  }, [session?.user.id]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Active projects"
          value={loading ? "..." : String(stats.projects)}
          trend="AI workflows ready"
        />
        <StatCard
          label="Uploaded files"
          value={loading ? "..." : String(stats.files)}
          trend="Specs, APIs, UI flows"
        />
        <StatCard
          label="AI runs"
          value={loading ? "..." : String(stats.aiRuns)}
          trend="Docs, tests, reviews"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <ActivityList logs={activity} />
        <EmptyState
          title="Your SDLC assistant is ready"
          description="Create a project, upload requirements, and run AI analysis to populate your first report."
          action={
            <Link
              href="/projects"
              className="rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-400"
            >
              Start a project
            </Link>
          }
        />
      </div>
    </div>
  );
}
