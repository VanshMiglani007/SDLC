"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      router.push("/dashboard");
    }

    setLoading(false);
  };

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  };

  return (
    <div className="glass rounded-3xl p-8 text-slate-100">
      <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
      <p className="mt-2 text-sm text-slate-400">
        Log in to your AI SDLC workspace.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleLogin}>
        <input
          className="w-full rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="w-full rounded-2xl border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none focus:border-teal-400"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {message && <p className="text-xs text-orange-300">{message}</p>}
        <button
          className="w-full rounded-full bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-300"
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <button
          className="w-full rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-3 text-sm font-semibold text-teal-300 hover:bg-teal-400/20 transition-all duration-300 mt-2"
          type="button"
          onClick={() => {
            localStorage.setItem("sdlc_demo_mode", "true");
            localStorage.setItem("sdlc_demo_email", "demo@company.com");
            window.location.href = "/dashboard";
          }}
        >
          Bypass Auth (Demo Mode)
        </button>
      </form>

      <button
        className="mt-4 w-full rounded-full border border-slate-600 px-4 py-3 text-sm text-slate-100 hover:border-white"
        onClick={handleGoogle}
      >
        Continue with Google
      </button>

      <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
        <Link href="/forgot" className="hover:text-white">
          Forgot password?
        </Link>
        <Link href="/signup" className="hover:text-white">
          Create account
        </Link>
      </div>
    </div>
  );
}
