"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useStore } from "./store-provider";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { currency, addItem } = useStore();
  return <article className="group">
    <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-bone">
      <Image src={product.image} fill sizes="(max-width:768px) 50vw, 25vw" alt={product.imageAlt} className="object-cover transition duration-700 ease-out group-hover:scale-[1.035]" style={{ objectPosition: index % 3 === 1 ? "65% center" : "center" }} />
      <span className="absolute left-4 top-4 text-[9px] uppercase tracking-[.18em] text-ivory mix-blend-difference">0{index + 1}</span>
    </Link>
    <div className="flex items-start justify-between pt-4"><div><Link href={`/product/${product.slug}`} className="font-display text-xl">{product.name}</Link><p className="mt-1 text-[10px] uppercase tracking-[.16em] text-ink/50">{product.category} · {formatPrice(product.price, currency)}</p></div><button onClick={() => addItem(product.slug)} aria-label={`Add ${product.name} to cart`} className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-ivory"><Plus size={15} /></button></div>
  </article>;
}
