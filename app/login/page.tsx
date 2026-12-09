"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthUnavailable from "@/components/AuthUnavailable";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setPending(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setPending(false);
    if (error) {
      setError("Incorrect email or password, or your email is not confirmed yet.");
      return;
    }
    router.replace("/account");
    router.refresh();
  }

  return (
    <main className="section wrap auth">
      <div className="eyebrow">MEMBERS</div>
      <h1 className="serif">Welcome back</h1>
      {isSupabaseConfigured ? (
        <form className="form panel" onSubmit={submit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button className="btn" disabled={pending}>{pending ? "Signing in..." : "Sign in"}</button>
          <p className="form-error" role="alert">{error}</p>
          <p className="muted">
            New to XENO ROYAL? <Link className="text-link" href="/signup">Create an account</Link>
          </p>
        </form>
      ) : (
        <AuthUnavailable />
      )}
    </main>
  );
}
