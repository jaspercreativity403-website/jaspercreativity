"use client";

import { Eye, EyeOff } from "lucide-react";
import { FormEvent, useState } from "react";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) {
        setError(result?.error ?? "Unable to sign in. Please check your details and try again.");
        return;
      }

      window.location.assign("/admin");
    } catch (requestError) {
      setError(requestError instanceof DOMException && requestError.name === "AbortError"
        ? "The sign-in request took too long. Please try again."
        : "Unable to reach the server. Please try again.");
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  }

  return <main className="grid min-h-screen place-items-center bg-ink px-5 py-28 text-ivory">
    <div className="w-full max-w-md border border-ivory/15 bg-ivory/[.04] p-8 md:p-12">
      <p className="eyebrow text-ivory/45">Private studio access</p>
      <h1 className="mt-4 font-display text-5xl">Admin login</h1>
      <p className="mt-4 text-sm leading-6 text-ivory/55">Manage product names, measurements, prices and photographs.</p>
      <form onSubmit={submit} className="mt-10 space-y-6">
        <label className="block text-[10px] uppercase tracking-[.16em] text-ivory/55">Email<input required type="email" name="email" autoComplete="username" className="mt-3 w-full border border-ivory/20 bg-transparent px-4 py-4 text-base normal-case tracking-normal text-ivory outline-none focus:border-ivory/60" /></label>
        <label className="block text-[10px] uppercase tracking-[.16em] text-ivory/55">Password<div className="relative mt-3"><input required type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" className="w-full border border-ivory/20 bg-transparent px-4 py-4 pr-12 text-base normal-case tracking-normal text-ivory outline-none focus:border-ivory/60" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 px-4 text-ivory/55 hover:text-ivory">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
        {error && <p role="alert" className="text-sm text-[#efb3aa]">{error}</p>}
        <button disabled={loading} className="w-full bg-ivory px-6 py-4 text-xs uppercase tracking-[.18em] text-ink disabled:opacity-50">{loading ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  </main>;
}
