"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "./store-provider";
import type { Currency } from "@/lib/types";

const nav = [["Collection", "/shop"], ["Process", "/#process"], ["Our Story", "/about"], ["Bespoke", "/bespoke"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { currency, setCurrency, count } = useStore();
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between border border-ink/10 bg-ivory/90 px-4 shadow-[0_8px_35px_rgba(36,34,31,.06)] backdrop-blur-xl md:px-6">
        <button aria-label="Open menu" className="md:hidden" onClick={() => setOpen(true)}><Menu size={21} /></button>
        <Link href="/" className="flex items-center" aria-label="Jasper Creativity Limited home">
          <Image src="/logo.png" width={158} height={92} alt="Jasper Creativity Limited" className="h-11 w-auto object-contain brightness-0 opacity-90" priority />
        </Link>
        <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[.16em] md:flex" aria-label="Primary navigation">
          {nav.map(([label, href]) => <Link key={href} className="link-underline" href={href}>{label}</Link>)}
        </nav>
        <div className="flex items-center gap-4">
          <select value={currency} onChange={e => setCurrency(e.target.value as Currency)} aria-label="Illustrative currency" className="hidden bg-transparent text-[10px] tracking-[.14em] outline-none sm:block">
            {(["USD", "EUR", "GBP", "NGN"] as Currency[]).map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search size={18} /></button>
          <Link href="/account" aria-label="Customer account"><UserRound size={18} /></Link>
          <Link href="/cart" className="relative" aria-label={`Cart with ${count} items`}><ShoppingBag size={18} /><span className="absolute -right-2.5 -top-2.5 text-[9px]">{count}</span></Link>
        </div>
      </div>
      {searchOpen && <div className="mx-auto mt-2 flex max-w-[1600px] border border-ink/10 bg-ivory p-4 shadow-xl"><input autoFocus placeholder="Search works and finishes…" className="w-full bg-transparent font-display text-xl outline-none" /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X /></button></div>}
      {open && <div className="fixed inset-0 z-50 flex flex-col bg-ink p-6 text-ivory md:hidden"><button className="self-end" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button><nav className="mt-20 flex flex-col gap-5 font-display text-5xl">{nav.map(([label, href]) => <Link key={href} onClick={() => setOpen(false)} href={href}>{label}</Link>)}</nav><div className="mt-10 flex flex-wrap gap-5 border-t border-ivory/15 pt-6 text-xs uppercase tracking-[.16em]"><Link onClick={() => setOpen(false)} href="/account/login">Sign in</Link><Link onClick={() => setOpen(false)} href="/account/signup">Create account</Link><Link onClick={() => setOpen(false)} href="/admin/login">Admin portal</Link></div><p className="mt-auto text-xs uppercase tracking-[.2em] text-ivory/60">Hand-shaped in Lagos.</p></div>}
    </header>
  );
}
