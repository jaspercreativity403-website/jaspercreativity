"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export default function ShopClient() {
  const params = useSearchParams();
  const initial = params.get("category") || "All";
  const [category, setCategory] = useState(initial);
  const [sort, setSort] = useState("Featured");
  const filtered = useMemo(() => products.filter(p => category === "All" || p.category === category).sort((a,b) => sort === "Price low" ? a.price-b.price : sort === "Price high" ? b.price-a.price : Number(!!b.featured)-Number(!!a.featured)), [category, sort]);
  return <main className="page-shell min-h-screen pb-32 pt-36 md:pt-44"><p className="eyebrow text-ink/50">The collection</p><div className="mt-4 flex flex-col justify-between gap-8 border-b border-ink/15 pb-10 md:flex-row md:items-end"><h1 className="font-display text-7xl md:text-9xl">Shop</h1><p className="max-w-sm text-sm leading-6 text-ink/60">Small-edition pieces and made-to-order forms. Currency conversions shown on this demo are illustrative.</p></div><div className="flex flex-col justify-between gap-5 py-8 md:flex-row"><div className="flex flex-wrap gap-5">{["All","Vessels","Furniture","Objects"].map(c=><button key={c} onClick={()=>setCategory(c)} className={`text-xs uppercase tracking-[.16em] ${category===c ? "border-b border-ink pb-1" : "text-ink/45"}`}>{c}</button>)}</div><select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)} className="bg-transparent text-xs uppercase tracking-[.14em] outline-none"><option>Featured</option><option>Price low</option><option>Price high</option></select></div><p className="mb-8 text-[10px] uppercase tracking-[.14em] text-ink/45">{filtered.length} pieces</p><div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">{filtered.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div></main>;
}
