"use client";

import Image from "next/image";
import { ChangeEvent, useState } from "react";
import type { Product } from "@/lib/types";

function newProduct(): Product {
  return {
    slug: `draft-${Date.now()}`,
    name: "",
    category: "Vessels",
    price: 0,
    priceNGN: 0,
    image: "",
    imageAlt: "",
    material: "Hand-shaped Jasfirbs wood-abstract composite",
    dimensions: "",
    description: "",
    featured: false,
  };
}

function isDraft(product: Product) {
  return product.slug.startsWith("draft-");
}

export function AdminProducts({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [status, setStatus] = useState<Record<string, string>>({});

  function update(slug: string, patch: Partial<Product>) {
    setProducts(items => items.map(item => item.slug === slug ? { ...item, ...patch } : item));
  }

  function addProduct() {
    const draft = newProduct();
    setProducts(items => [draft, ...items]);
    setStatus(current => ({ ...current, [draft.slug]: "Complete the details, upload a photo, then publish." }));
  }

  function discard(slug: string) {
    setProducts(items => items.filter(item => item.slug !== slug));
    setStatus(current => {
      const next = { ...current };
      delete next[slug];
      return next;
    });
  }

  async function upload(slug: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus(current => ({ ...current, [slug]: "Uploading image…" }));
    const body = new FormData();
    body.append("image", file);
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = await response.json().catch(() => null) as { url?: string; error?: string } | null;
      if (!response.ok || !result?.url) {
        setStatus(current => ({ ...current, [slug]: result?.error ?? "Upload failed. Please try again." }));
        return;
      }
      update(slug, { image: result.url });
      setStatus(current => ({ ...current, [slug]: "Image ready—publish or save the product." }));
    } catch {
      setStatus(current => ({ ...current, [slug]: "Unable to upload the image. Please try again." }));
    } finally {
      event.target.value = "";
    }
  }

  async function save(product: Product) {
    const creating = isDraft(product);
    setStatus(current => ({ ...current, [product.slug]: creating ? "Publishing…" : "Saving…" }));
    try {
      const response = await fetch("/api/admin/products", {
        method: creating ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const result = await response.json().catch(() => null) as { product?: Product; error?: string } | null;
      if (!response.ok || !result?.product) {
        setStatus(current => ({ ...current, [product.slug]: result?.error ?? "Save failed. Please try again." }));
        return;
      }
      setProducts(items => items.map(item => item.slug === product.slug ? result.product! : item));
      setStatus(current => {
        const next = { ...current };
        delete next[product.slug];
        next[result.product!.slug] = creating ? "Published to the shop." : "Saved and published.";
        return next;
      });
    } catch {
      setStatus(current => ({ ...current, [product.slug]: "Unable to save. Please try again." }));
    }
  }

  const hasDraft = products.some(isDraft);

  return <div className="mt-10">
    <div className="flex flex-col gap-4 border border-ink/15 bg-ivory p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div><h3 className="font-display text-3xl">Add to the collection</h3><p className="mt-2 max-w-xl text-sm leading-6 text-ink/55">Upload a product photograph and enter its name, size, material, price and full description.</p></div>
      <button type="button" onClick={addProduct} disabled={hasDraft} className="shrink-0 bg-ink px-7 py-4 text-[10px] uppercase tracking-[.16em] text-ivory disabled:cursor-not-allowed disabled:opacity-40">{hasDraft ? "Finish new product below" : "+ Add new product"}</button>
    </div>

    <div className="mt-8 grid gap-8 xl:grid-cols-2">
      {products.map(product => <section key={product.slug} className={`border bg-ivory p-5 md:p-8 ${isDraft(product) ? "border-burgundy ring-1 ring-burgundy/20" : "border-ink/15"}`}>
        {isDraft(product) && <div className="mb-6 flex items-center justify-between border-b border-ink/10 pb-4"><p className="text-[10px] uppercase tracking-[.16em] text-burgundy">New product</p><button type="button" onClick={() => discard(product.slug)} className="text-[10px] uppercase tracking-[.14em] text-ink/45 underline">Discard</button></div>}
        <div className="grid gap-7 sm:grid-cols-[12rem_1fr]">
          <div>
            <div className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-bone">
              {product.image ? <Image src={product.image} alt={product.imageAlt || product.name || "Product preview"} fill sizes="200px" className="object-contain p-3" /> : <p className="px-5 text-center text-[10px] uppercase leading-5 tracking-[.14em] text-ink/35">Upload product photo</p>}
            </div>
            <label className="mt-3 block cursor-pointer bg-ink px-4 py-3 text-center text-[10px] uppercase tracking-[.14em] text-ivory">{product.image ? "Change photo" : "Upload photo"}<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={event => upload(product.slug, event)} /></label>
            <p className="mt-2 text-[10px] leading-4 text-ink/45">JPG, PNG or WebP. Maximum 8 MB.</p>
          </div>
          <div className="grid content-start gap-4">
            <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Product name<input value={product.name} onChange={event => update(product.slug, { name: event.target.value })} placeholder="e.g. Royal Jas" className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-lg normal-case tracking-normal text-ink outline-none" /></label>
            <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Category<select value={product.category} onChange={event => update(product.slug, { category: event.target.value as Product["category"] })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none"><option value="Vessels">Flower vase</option><option value="Sculptures">Sculpture / trophy / miniature</option></select></label>
            <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Measurements<input value={product.dimensions} onChange={event => update(product.slug, { dimensions: event.target.value })} placeholder="e.g. 16 in length × 9 in breadth" className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
            <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Material<input value={product.material} onChange={event => update(product.slug, { material: event.target.value })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Price in USD<input type="number" min="0" step="1" value={product.price} onChange={event => update(product.slug, { price: Number(event.target.value) })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
              <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Price in NGN<input type="number" min="0" step="100" value={product.priceNGN ?? 0} onChange={event => update(product.slug, { priceNGN: Number(event.target.value) })} className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
              <p className="text-[10px] leading-4 text-ink/40 sm:col-span-2">Enter exact prices for each currency. A value of 0 means request a quote in that currency.</p>
            </div>
            <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Photo description<input value={product.imageAlt} onChange={event => update(product.slug, { imageAlt: event.target.value })} placeholder="Describe the colour and design" className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base normal-case tracking-normal text-ink outline-none" /></label>
            <label className="text-[10px] uppercase tracking-[.14em] text-ink/45">Product details<textarea rows={4} value={product.description} onChange={event => update(product.slug, { description: event.target.value })} placeholder="Tell customers about the shape, finish and character of the piece." className="mt-2 w-full border border-ink/20 bg-transparent p-3 text-sm normal-case leading-6 tracking-normal text-ink outline-none" /></label>
            <label className="flex items-center gap-3 text-[10px] uppercase tracking-[.14em] text-ink/55"><input type="checkbox" checked={Boolean(product.featured)} onChange={event => update(product.slug, { featured: event.target.checked })} /> Show as a featured product</label>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-xs text-ink/55">{status[product.slug]}</p>
          <button type="button" onClick={() => save(product)} className="shrink-0 bg-burgundy px-6 py-3 text-[10px] uppercase tracking-[.16em] text-ivory">{isDraft(product) ? "Publish product" : "Save changes"}</button>
        </div>
      </section>)}
    </div>
  </div>;
}
