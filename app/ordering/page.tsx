import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Ordering Information", description: "How product enquiries, shipping quotes and order confirmation currently work." };

export default function OrderingPage() {
  const steps = [
    ["01", "Select", "Choose a finished work or begin a bespoke conversation."],
    ["02", "Confirm", "The studio confirms availability, dimensions, finish, destination and production timing."],
    ["03", "Quote", "Packing, insured delivery and destination requirements are assessed before a final total is issued."],
    ["04", "Approve", "The order moves forward only after the customer approves the final scope and payment terms."]
  ];
  return <main className="pb-32 pt-36 md:pt-44"><section className="page-shell"><p className="eyebrow text-ink/50">Ordering information</p><h1 className="mt-5 max-w-6xl font-display text-7xl leading-[.88] md:text-9xl">A considered path<br /><em className="font-normal text-burgundy">from studio to space.</em></h1><p className="ml-auto mt-10 max-w-lg leading-7 text-ink/60">Because every work is individually finished and international handling varies, availability and delivery are confirmed before an order is accepted.</p></section><section className="page-shell mt-24 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{steps.map(([number,title,body])=><div className="border-t border-ink/20 pt-6" key={number}><span className="text-xs text-burgundy">{number}</span><h2 className="mt-10 font-display text-3xl">{title}</h2><p className="mt-4 text-sm leading-7 text-ink/60">{body}</p></div>)}</section><section className="mt-28 bg-ink py-24 text-ivory"><div className="page-shell grid gap-12 lg:grid-cols-2 lg:items-end"><div><p className="eyebrow text-ivory/45">Current checkout status</p><h2 className="mt-5 font-display text-5xl leading-[.95] md:text-7xl">Enquiry first.<br />Secure checkout next.</h2></div><div><p className="max-w-lg leading-7 text-ivory/60">Online payments will be activated after the studio's merchant verification, settlement account and shipping rules are complete. Until then, the website will never imply that a demo action has taken payment.</p><Link href="/bespoke" className="mt-8 inline-block border-b border-ivory/40 pb-2 text-xs uppercase tracking-[.18em]">Request an order conversation</Link></div></div></section></main>;
}
