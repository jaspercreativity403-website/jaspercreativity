"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export default function ShopClient() {
  const [sort, setSort] = useState("Featured");
  const filtered = useMemo(() => [...products].sort((a,b) => sort === "Price low" ? a.price-b.price : sort === "Price high" ? b.price-a.price : Number(!!b.featured)-Number(!!a.featured)), [sort]);
  return <main className="page-shell min-h-screen pb-32 pt-36 md:pt-44"><p className="eyebrow text-ink/50">The studio collection</p><div className="mt-4 flex flex-col justify-between gap-8 border-b border-ink/15 pb-10 md:flex-row md:items-end"><h1 className="font-display text-7xl md:text-9xl">Collection</h1><p className="max-w-sm text-sm leading-6 text-ink/60">Five hand-shaped works, each finished individually in the Lagos studio. Currency conversions are illustrative.</p></div><div className="flex items-center justify-between gap-5 py-8"><p className="text-[10px] uppercase tracking-[.14em] text-ink/45">{filtered.length} pieces</p><select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)} className="bg-transparent text-xs uppercase tracking-[.14em] outline-none"><option>Featured</option><option>Price low</option><option>Price high</option></select></div><div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-5 md:gap-x-6">{filtered.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div></main>;
}
