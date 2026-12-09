"use client";

import Link from "next/link";
import { useState } from "react";
import AuthUnavailable from "@/components/AuthUnavailable";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Status = { type: "idle" | "error" | "success"; message?: string };

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setStatus({ type: "error", message: "Passwords do not match." });
      return;
    }
    const supabase = createClient();
    if (!supabase) return;
    setPending(true);
    const redirectBase = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || window.location.origin;
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: name.trim() }, emailRedirectTo: `${redirectBase}/account` },
    });
    setPending(false);
    if (error?.code === "weak_password") {
      setStatus({ type: "error", message: "Please choose a stronger password." });
    } else if (error && error.code !== "user_already_exists") {
      setStatus({ type: "error", message: "We couldn't create your account right now. Please try again." });
    } else {
      setStatus({ type: "success", message: "Almost there. If this email can be registered, we've sent a confirmation link to it." });
    }
  }

  return (
    <main className="section wrap auth">
      <div className="eyebrow">JOIN XENO ROYAL</div>
      <h1 className="serif">Create account</h1>
      <p className="muted">Save your details for faster checkout and keep track of your orders.</p>
      {isSupabaseConfigured ? (
        <form className="form panel" onSubmit={submit} noValidate={false}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" required maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">Password (minimum 8 characters)</label>
            <input id="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="confirm">Confirm password</label>
            <input id="confirm" type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </div>
          <button className="btn" disabled={pending}>{pending ? "Creating account..." : "Create account"}</button>
          <p className={status.type === "error" ? "form-error" : "muted"} role={status.type === "error" ? "alert" : "status"}>
            {status.message}
          </p>
          <p className="muted">
            Already have an account? <Link className="text-link" href="/login">Sign in</Link>
          </p>
        </form>
      ) : (
        <AuthUnavailable />
      )}
    </main>
  );
}
