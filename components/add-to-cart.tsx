"use client";

import { useState } from "react";
import { useStore } from "./store-provider";

export function AddToCart({ slug }: { slug: string }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useStore();
  return <div className="mt-10"><div className="mb-4 flex w-fit items-center border border-ink/20"><button onClick={() => setQuantity(Math.max(1, quantity-1))} className="px-4 py-3" aria-label="Decrease quantity">−</button><span className="min-w-8 text-center text-sm">{quantity}</span><button onClick={() => setQuantity(quantity+1)} className="px-4 py-3" aria-label="Increase quantity">+</button></div><button onClick={() => { addItem(slug, quantity); setAdded(true); setTimeout(()=>setAdded(false),1600); }} className="w-full bg-ink px-6 py-5 text-xs uppercase tracking-[.18em] text-ivory transition hover:bg-tobacco">{added ? "Added to cart" : "Add to cart"}</button></div>;
}
