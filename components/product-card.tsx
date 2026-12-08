"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { formatProductPrice, productPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { ProductArtwork } from "./product-artwork";
import { useStore } from "./store-provider";

export function ProductCard({ product, index = 0, dark = false }: { product: Product; index?: number; dark?: boolean }) {
  const { currency, addItem } = useStore();
  return <article className="group">
    <Link href={`/product/${product.slug}`} className={`relative block aspect-[4/5] overflow-hidden ${dark ? "bg-ivory/[.06]" : "bg-bone"}`}>
      <div className="absolute inset-x-[12%] bottom-[6%] h-[74%] rounded-t-full bg-white/[.055]" />
      <ProductArtwork product={product} sizes="(max-width:768px) 50vw, 25vw" imageClassName="object-contain p-3 drop-shadow-[0_24px_18px_rgba(30,20,14,.2)] transition duration-700 ease-out group-hover:scale-[1.035] md:p-5" />
      <span className={`absolute left-4 top-4 text-[9px] uppercase tracking-[.18em] ${dark ? "text-ivory/45" : "text-ink/45"}`}>0{index + 1}</span>
    </Link>
    <div className="flex items-start justify-between gap-3 pt-4"><div><Link href={`/product/${product.slug}`} className="font-display text-xl">{product.name}</Link><p className={`mt-1 text-[10px] uppercase tracking-[.12em] ${dark ? "text-ivory/45" : "text-ink/50"}`}>{product.dimensions}</p><p className={`mt-1 text-[10px] uppercase tracking-[.16em] ${dark ? "text-ivory/45" : "text-ink/50"}`}>{formatProductPrice(product, currency)}</p></div><button onClick={() => addItem(product.slug)} aria-label={`Add ${product.name} to cart`} disabled={productPrice(product, currency) <= 0} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-35 ${dark ? "border-ivory/25 hover:bg-ivory hover:text-ink" : "border-ink/20 hover:bg-ink hover:text-ivory"}`}><Plus size={15} /></button></div>
  </article>;
}
