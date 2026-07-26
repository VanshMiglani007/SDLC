"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(() => {
    if (typeof window === "undefined") return true;
    const saved = window.localStorage.getItem("ai-sdlc-settings");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        return Boolean(data.notifications);
      } catch {
        return true;
      }
    }
    return true;
  });

  const [autoReports, setAutoReports] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = window.localStorage.getItem("ai-sdlc-settings");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        return Boolean(data.autoReports);
      } catch {
        return false;
      }
    }
    return false;
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    window.localStorage.setItem(
      "ai-sdlc-settings",
      JSON.stringify({ notifications, autoReports })
    );
    setMessage("Settings saved.");
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Settings
        </p>
        <h2 className="text-2xl font-semibold text-white">Workspace controls</h2>
      </div>

      <div className="glass rounded-3xl p-6 space-y-4">
        <label className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/40 px-4 py-3 text-sm text-slate-200">
          <span>Enable notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(event) => setNotifications(event.target.checked)}
          />
        </label>
        <label className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/40 px-4 py-3 text-sm text-slate-200">
          <span>Auto-generate weekly reports</span>
          <input
            type="checkbox"
            checked={autoReports}
            onChange={(event) => setAutoReports(event.target.checked)}
          />
        </label>
        {message && <p className="text-xs text-teal-300">{message}</p>}
        <button
          className="rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-400"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save settings"}
        </button>
      </div>
    </div>
  );
}
