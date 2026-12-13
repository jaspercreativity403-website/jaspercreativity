"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AccountAuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (mode === "signup" && form.get("password") !== form.get("confirmPassword")) {
      setError("The passwords do not match.");
      return;
    }
    setLoading(true);
    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.get("name"), email: form.get("email"), password: form.get("password") }),
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Unable to continue.");
      setLoading(false);
      return;
    }
    router.replace("/account");
    router.refresh();
  }

  return <main className="grid min-h-screen place-items-center bg-bone px-5 py-32">
    <div className="w-full max-w-md border border-ink/15 bg-ivory p-8 md:p-12">
      <p className="eyebrow text-ink/45">Customer account</p>
      <h1 className="mt-4 font-display text-5xl">{mode === "signup" ? "Create account" : "Sign in"}</h1>
      <p className="mt-4 text-sm leading-6 text-ink/55">{mode === "signup" ? "Create an account to keep your order history in one place." : "View your orders and continue shopping."}</p>
      <form onSubmit={submit} className="mt-9 space-y-5">
        {mode === "signup" && <label className="block text-[10px] uppercase tracking-[.15em] text-ink/50">Full name<input required name="name" autoComplete="name" className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 text-base normal-case tracking-normal outline-none" /></label>}
        <label className="block text-[10px] uppercase tracking-[.15em] text-ink/50">Email<input required type="email" name="email" autoComplete="email" className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="block text-[10px] uppercase tracking-[.15em] text-ink/50">Password<div className="relative mt-2"><input required minLength={10} type={showPassword ? "text" : "password"} name="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} className="w-full border border-ink/20 bg-transparent px-4 py-3 pr-12 text-base normal-case tracking-normal outline-none" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 px-4 text-ink/50 hover:text-ink">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
        {mode === "signup" && <label className="block text-[10px] uppercase tracking-[.15em] text-ink/50">Confirm password<div className="relative mt-2"><input required minLength={10} type={showConfirmPassword ? "text" : "password"} name="confirmPassword" autoComplete="new-password" className="w-full border border-ink/20 bg-transparent px-4 py-3 pr-12 text-base normal-case tracking-normal outline-none" /><button type="button" onClick={() => setShowConfirmPassword((visible) => !visible)} aria-label={showConfirmPassword ? "Hide password confirmation" : "Show password confirmation"} className="absolute inset-y-0 right-0 px-4 text-ink/50 hover:text-ink">{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>}
        {error && <p role="alert" className="text-sm text-burgundy">{error}</p>}
        <button disabled={loading} className="w-full bg-ink px-6 py-4 text-xs uppercase tracking-[.18em] text-ivory disabled:opacity-50">{loading ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-ink/55">{mode === "signup" ? <>Already registered? <Link className="underline" href="/account/login">Sign in</Link></> : <>New customer? <Link className="underline" href="/account/signup">Create an account</Link></>}</p>
      <div className="mt-8 border-t border-ink/10 pt-5 text-center"><Link href="/admin/login" className="text-[10px] uppercase tracking-[.15em] text-ink/40 underline">Administrator portal</Link></div>
    </div>
  </main>;
}
