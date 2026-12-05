"use client";

import Image from "next/image";
import { ChangeEvent, useState } from "react";
import type { Product } from "@/lib/types";

export function AdminProducts({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [status, setStatus] = useState<Record<string, string>>({});

  function update(slug: string, patch: Partial<Product>) {
    setProducts(items => items.map(item => item.slug === slug ? { ...item, ...patch } : item));
  }

  async function upload(slug: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus(current => ({ ...current, [slug]: "Uploading image…" }));
    const body = new FormData();
    body.append("image", file);
    const response = await fetch("/api/admin/upload", { method: "POST", body });
    const result = await response.json();
    if (!response.ok) {
      setStatus(current => ({ ...current, [slug]: result.error ?? "Upload failed." }));
      return;
    }
    update(slug, { image: result.url });
    setStatus(current => ({ ...current, [slug]: "Image ready—save the product to publish it." }));
  }

  async function save(product: Product) {
    setStatus(current => ({ ...current, [product.slug]: "Saving…" }));
    const response = await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const result = await response.json();
    if (!response.ok) {
      setStatus(current => ({ ...current, [product.slug]: result.error ?? "Save failed." }));
      return;
    }
    update(product.slug, result.product);
    setStatus(current => ({ ...current, [product.slug]: "Saved and published." }));
  }

  return <div className="mt-12 grid gap-8 xl:grid-cols-2">
    {products.map(product => <section key={product.slug} className="border border-ink/15 bg-ivory p-5 md:p-8">
      <div className="grid gap-7 sm:grid-cols-[12rem_1fr]">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-bone"><Image src={product.image} alt={product.imageAlt} fill sizes="200px" className="object-contain p-3" /></div>
          <label className="mt-3 block cursor-pointer bg-ink px-4 py-3 text-center text-[10px] uppercase tracking-[.14em] text-ivory">Upload new photo<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={event => upload(product.slug, event)} /></label>
          <p className="mt-2 text-[10px] leading-4 text-ink/45">JPG, PNG or WebP. Maximum 8 MB.</p>
        </div>
        <div className="grid content-start gap-4">
          <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Product name<input value={product.name} onChange={event => update(product.slug, { name: event.target.value })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-lg normal-case tracking-normal text-ink outline-none" /></label>
          <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Measurements<input value={product.dimensions} onChange={event => update(product.slug, { dimensions: event.target.value })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
          <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Price in USD (0 = enquiry)<input type="number" min="0" step="1" value={product.price} onChange={event => update(product.slug, { price: Number(event.target.value) })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
          <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Description<textarea rows={3} value={product.description} onChange={event => update(product.slug, { description: event.target.value })} className="mt-2 w-full border border-ink/20 bg-transparent p-3 text-sm normal-case leading-6 tracking-normal text-ink outline-none" /></label>
          <label className="flex items-center gap-3 text-[10px] uppercase tracking-[.14em] text-ink/55"><input type="checkbox" checked={Boolean(product.featured)} onChange={event => update(product.slug, { featured: event.target.checked })} /> Featured product</label>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
        <p aria-live="polite" className="text-xs text-ink/55">{status[product.slug]}</p>
        <button onClick={() => save(product)} className="shrink-0 bg-burgundy px-6 py-3 text-[10px] uppercase tracking-[.16em] text-ivory">Save product</button>
      </div>
    </section>)}
  </div>;
}
