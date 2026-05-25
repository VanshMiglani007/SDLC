"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { supabase } from "@/lib/supabase/client";

export default function ProfilePage() {
  const { session } = useAuth();
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (!session?.user.id) {
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", session.user.id)
        .single();
      if (data) {
        setFullName(data.full_name ?? "");
        setRole(data.role ?? "");
      }
    };

    loadProfile();
  }, [session?.user.id]);

  const handleSave = async () => {
    if (!session?.user.id) {
      return;
    }
    setSaving(true);
    setMessage(null);

    const { error } = await supabase.from("profiles").upsert({
      id: session.user.id,
      full_name: fullName,
      role,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Profile updated.");
    }

    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Profile
        </p>
        <h2 className="text-2xl font-semibold text-white">Your account</h2>
      </div>

      <div className="glass rounded-3xl p-6">
        <p className="text-sm text-slate-400">Email</p>
        <p className="mt-1 text-white">{session?.user.email}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input
            className="rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
            placeholder="Full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
          <input
            className="rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
            placeholder="Role (e.g. QA Lead)"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          />
        </div>
        {message && <p className="mt-3 text-xs text-teal-300">{message}</p>}
        <button
          className="mt-4 rounded-full bg-teal-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-300"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save profile"}
        </button>
      </div>
    </div>
  );
}
