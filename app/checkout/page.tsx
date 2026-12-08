"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useStore } from "@/components/store-provider";
import { formatPrice, productPrice } from "@/lib/format";
import { useProducts } from "@/lib/use-products";

export default function CheckoutPage() {
  const { cart, currency, clearCart } = useStore();
  const products = useProducts();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{ orderId: string; requiresQuote: boolean } | null>(null);
  const rows = useMemo(() => cart.map(item => ({ ...item, product: products.find(product => product.slug === item.slug) })).filter(row => row.product), [cart, products]);
  const subtotal = rows.reduce((total, row) => total + (row.product ? productPrice(row.product, currency) : 0) * row.quantity, 0);
  const requiresQuote = rows.some(row => !row.product || productPrice(row.product, currency) <= 0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currency,
          website: form.get("website"),
          items: cart,
          customer: {
            fullName: form.get("fullName"),
            email: form.get("email"),
            phone: form.get("phone"),
            address: form.get("address"),
            city: form.get("city"),
            state: form.get("state"),
            country: form.get("country"),
            notes: form.get("notes"),
          },
        }),
      });
      const result = await response.json().catch(() => null) as { error?: string; authorizationUrl?: string; orderId?: string; requiresQuote?: boolean } | null;
      if (!response.ok || !result) {
        setError(result?.error ?? "We could not place your order. Please try again.");
        return;
      }
      if (result.authorizationUrl) {
        window.location.assign(result.authorizationUrl);
        return;
      }
      if (!result.orderId || typeof result.requiresQuote !== "boolean") {
        setError("The server returned an invalid order response. Please try again.");
        return;
      }
      setConfirmation({ orderId: result.orderId, requiresQuote: result.requiresQuote });
      clearCart();
    } catch {
      setError("Unable to reach secure checkout. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) return <main className="page-shell min-h-[75vh] pb-32 pt-40"><div className="mx-auto max-w-3xl border border-ink/15 bg-bone p-8 text-center md:p-16"><p className="eyebrow text-burgundy">Order received</p><h1 className="mt-5 font-display text-6xl">Thank you.</h1><p className="mt-7 text-lg">Your order number is <strong>{confirmation.orderId}</strong>.</p><p className="mx-auto mt-4 max-w-xl leading-7 text-ink/60">{confirmation.requiresQuote ? "The studio will confirm availability, final pricing, shipping and payment instructions before your order is accepted." : "The studio will confirm availability, shipping and payment instructions shortly."}</p><div className="mt-10 flex flex-wrap justify-center gap-4"><Link href="/shop" className="bg-ink px-7 py-4 text-xs uppercase tracking-[.16em] text-ivory">Continue shopping</Link><Link href="/bespoke" className="border border-ink/20 px-7 py-4 text-xs uppercase tracking-[.16em]">Request a custom design</Link></div></div></main>;

  if (!rows.length) return <main className="page-shell min-h-[75vh] pb-32 pt-40 text-center"><h1 className="font-display text-6xl">Your cart is empty.</h1><p className="mt-5 text-ink/60">Add an available piece before proceeding to checkout.</p><Link href="/shop" className="mt-9 inline-block bg-ink px-8 py-4 text-xs uppercase tracking-[.16em] text-ivory">Shop available products</Link></main>;

  return <main className="page-shell pb-32 pt-36 md:pt-44">
    <p className="eyebrow text-ink/50">Order available products</p>
    <h1 className="mt-4 font-display text-7xl md:text-9xl">Checkout</h1>
    <div className="mt-14 grid gap-14 lg:grid-cols-[1.1fr_.9fr]">
      <form onSubmit={submit} className="grid gap-x-6 gap-y-7 md:grid-cols-2">
        <div className="md:col-span-2"><h2 className="font-display text-3xl">Contact and delivery</h2><p className="mt-2 text-sm leading-6 text-ink/55">We use these details only to confirm your order, delivery and payment.</p></div>
        <label className="text-xs uppercase tracking-[.14em]">Full name *<input required name="fullName" autoComplete="name" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em]">Email *<input required type="email" name="email" autoComplete="email" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em]">Phone / WhatsApp *<input required type="tel" name="phone" autoComplete="tel" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em]">Country *<input required name="country" autoComplete="country-name" defaultValue="Nigeria" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em] md:col-span-2">Delivery address *<input required name="address" autoComplete="street-address" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em]">City *<input required name="city" autoComplete="address-level2" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em]">State / region<input name="state" autoComplete="address-level1" className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-base normal-case tracking-normal outline-none" /></label>
        <label className="text-xs uppercase tracking-[.14em] md:col-span-2">Order notes<textarea name="notes" rows={4} placeholder="Delivery notes or questions…" className="mt-3 w-full border border-ink/25 bg-transparent p-4 text-base normal-case tracking-normal outline-none placeholder:text-ink/35" /></label>
        <label className="sr-only" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        {error && <p role="alert" className="text-sm text-burgundy md:col-span-2">{error}</p>}
        <button disabled={submitting} className="bg-ink px-8 py-5 text-xs uppercase tracking-[.18em] text-ivory disabled:opacity-50 md:col-span-2">{submitting ? "Preparing checkout…" : requiresQuote ? "Place order" : "Proceed to secure payment"}</button>
        <p className="text-xs leading-5 text-ink/45 md:col-span-2">Submitting creates an order request. The studio confirms availability, shipping and payment before the order becomes final.</p>
      </form>
      <aside className="h-fit bg-bone p-7 md:p-10">
        <h2 className="font-display text-3xl">Your order</h2>
        <div className="mt-6 border-t border-ink/15">{rows.map(row => row.product && <div key={row.product.slug} className="grid grid-cols-[4.5rem_1fr_auto] gap-4 border-b border-ink/15 py-5"><div className="relative aspect-[4/5] bg-ivory"><Image src={row.product.image} alt={row.product.imageAlt} fill sizes="80px" className="object-contain p-1" /></div><div><p className="font-display text-xl">{row.product.name}</p><p className="mt-1 text-[10px] uppercase tracking-[.12em] text-ink/45">Qty {row.quantity} · {row.product.dimensions}</p></div><p className="text-xs">{productPrice(row.product, currency) > 0 ? formatPrice(productPrice(row.product, currency) * row.quantity, currency) : "Quote"}</p></div>)}</div>
        <div className="mt-6 flex justify-between text-sm"><span>{requiresQuote ? "Current pricing" : "Subtotal"}</span><strong>{requiresQuote ? "Confirmed by studio" : formatPrice(subtotal, currency)}</strong></div>
        <div className="mt-8 border-t border-ink/15 pt-6"><p className="text-sm leading-6 text-ink/55">Looking for a different size, colour or one-of-a-kind piece?</p><Link href="/bespoke" className="mt-4 inline-block border-b border-ink/40 pb-2 text-[10px] uppercase tracking-[.15em]">Request a custom design</Link></div>
      </aside>
    </div>
  </main>;
}
