"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { productPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ShopClient({ products }: { products: Product[] }) {
  const [sort, setSort] = useState("Featured");
  const { currency } = useStore();
  const filtered = useMemo(() => [...products].sort((a, b) => sort === "Price low" ? productPrice(a, currency) - productPrice(b, currency) : sort === "Price high" ? productPrice(b, currency) - productPrice(a, currency) : Number(!!b.featured) - Number(!!a.featured)), [currency, products, sort]);

  return <main className="page-shell min-h-screen pb-32 pt-36 md:pt-44">
    <p className="eyebrow text-ink/50">The studio collection</p>
    <div className="mt-4 flex flex-col justify-between gap-8 border-b border-ink/15 pb-10 md:flex-row md:items-end">
      <h1 className="font-display text-7xl md:text-9xl">Collection</h1>
      <p className="max-w-sm text-sm leading-6 text-ink/60">Seven named Jasfirbs flower vases and sculptural works, each finished individually in the Lagos studio.</p>
    </div>
    <div className="flex items-center justify-between gap-5 py-8">
      <p className="text-[10px] uppercase tracking-[.14em] text-ink/45">{filtered.length} pieces</p>
      <select aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value)} className="bg-transparent text-xs uppercase tracking-[.14em] outline-none"><option>Featured</option><option>Price low</option><option>Price high</option></select>
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{filtered.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div>
  </main>;
}
