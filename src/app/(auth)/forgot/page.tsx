"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReset = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Password reset link sent. Check your inbox.");
    }

    setLoading(false);
  };

  return (
    <div className="glass rounded-3xl p-8 text-slate-100">
      <h1 className="text-2xl font-semibold text-white">Reset password</h1>
      <p className="mt-2 text-sm text-slate-400">
        We will email you a secure reset link.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleReset}>
        <input
          className="w-full rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        {message && <p className="text-xs text-orange-300">{message}</p>}
        <button
          className="w-full rounded-full bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-300"
          type="submit"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send reset link"}
        </button>
      </form>

      <div className="mt-6 text-xs text-slate-400">
        <Link href="/login" className="hover:text-white">
          Back to login
        </Link>
      </div>
    </div>
  );
}
