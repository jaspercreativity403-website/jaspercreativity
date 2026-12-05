"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Unable to sign in.");
      setLoading(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return <main className="grid min-h-screen place-items-center bg-ink px-5 py-28 text-ivory">
    <div className="w-full max-w-md border border-ivory/15 bg-ivory/[.04] p-8 md:p-12">
      <p className="eyebrow text-ivory/45">Private studio access</p>
      <h1 className="mt-4 font-display text-5xl">Admin login</h1>
      <p className="mt-4 text-sm leading-6 text-ivory/55">Manage product names, measurements, prices and photographs.</p>
      <form onSubmit={submit} className="mt-10 space-y-6">
        <label className="block text-[10px] uppercase tracking-[.16em] text-ivory/55">Email<input required type="email" name="email" autoComplete="username" className="mt-3 w-full border border-ivory/20 bg-transparent px-4 py-4 text-base normal-case tracking-normal text-ivory outline-none focus:border-ivory/60" /></label>
        <label className="block text-[10px] uppercase tracking-[.16em] text-ivory/55">Password<input required type="password" name="password" autoComplete="current-password" className="mt-3 w-full border border-ivory/20 bg-transparent px-4 py-4 text-base normal-case tracking-normal text-ivory outline-none focus:border-ivory/60" /></label>
        {error && <p role="alert" className="text-sm text-[#efb3aa]">{error}</p>}
        <button disabled={loading} className="w-full bg-ivory px-6 py-4 text-xs uppercase tracking-[.18em] text-ink disabled:opacity-50">{loading ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  </main>;
}
