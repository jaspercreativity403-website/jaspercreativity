import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Ordering Information", description: "How to order available Jasper Creativity products or request a custom design." };

export default function OrderingPage() {
  const steps = [
    ["01", "Choose", "Add an available vase or sculpture to your cart. Custom sizes and colours begin on the bespoke page."],
    ["02", "Place order", "Complete checkout with your contact and delivery details. You receive an order number immediately."],
    ["03", "Confirm", "The studio confirms stock, final price, packing, shipping and delivery timing for your destination."],
    ["04", "Pay", "Secure payment instructions are issued after the order details and total have been confirmed."],
  ];
  return <main className="pb-32 pt-36 md:pt-44">
    <section className="page-shell"><p className="eyebrow text-ink/50">Ordering information</p><h1 className="mt-5 max-w-6xl font-display text-7xl leading-[.88] md:text-9xl">Available pieces<br /><em className="font-normal text-burgundy">or made for you.</em></h1><p className="ml-auto mt-10 max-w-lg leading-7 text-ink/60">Order finished products through the cart and checkout. For a different size, colour or original form, request a custom design.</p></section>
    <section className="page-shell mt-24 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, body]) => <div className="border-t border-ink/20 pt-6" key={number}><span className="text-xs text-burgundy">{number}</span><h2 className="mt-10 font-display text-3xl">{title}</h2><p className="mt-4 text-sm leading-7 text-ink/60">{body}</p></div>)}</section>
    <section className="mt-28 bg-ink py-24 text-ivory"><div className="page-shell grid gap-12 lg:grid-cols-2"><div><p className="eyebrow text-ivory/45">Available collection</p><h2 className="mt-5 font-display text-5xl leading-[.95] md:text-7xl">Choose it.<br />Place your order.</h2><p className="mt-6 max-w-lg leading-7 text-ivory/60">Add available products to the cart, proceed to checkout and submit your delivery details.</p><Link href="/shop" className="mt-8 inline-block bg-ivory px-7 py-4 text-xs uppercase tracking-[.18em] text-ink">Shop available products</Link></div><div className="border-t border-ivory/20 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0"><p className="eyebrow text-ivory/45">Custom design</p><h2 className="mt-5 font-display text-5xl leading-[.95] md:text-7xl">Imagine it.<br />We shape it.</h2><p className="mt-6 max-w-lg leading-7 text-ivory/60">Share the intended space, dimensions, colours and feeling for a one-of-a-kind commission.</p><Link href="/bespoke" className="mt-8 inline-block border-b border-ivory/40 pb-2 text-xs uppercase tracking-[.18em]">Request a custom design</Link></div></div></section>
  </main>;
}
