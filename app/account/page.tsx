import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/user-auth";
import { getOrders } from "@/lib/orders";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const statusLabels: Record<Order["status"], string> = {
  new: "Order received",
  pending_payment: "Awaiting payment",
  paid: "Payment received",
  confirmed: "Confirmed / preparing",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/account/login");
  const orders = (await getOrders()).filter(order => order.customer.email === user.email);
  return <main className="page-shell min-h-[75vh] pb-32 pt-36 md:pt-44">
    <p className="eyebrow text-ink/45">Customer account</p>
    <div className="mt-4 flex flex-col gap-7 border-b border-ink/15 pb-10 md:flex-row md:items-end md:justify-between"><div><h1 className="font-display text-6xl md:text-8xl">Welcome, {user.name.split(" ")[0]}.</h1><p className="mt-4 text-ink/55">{user.email}</p></div><form action="/api/auth/logout" method="post"><button className="border border-ink/20 px-6 py-3 text-[10px] uppercase tracking-[.16em]">Sign out</button></form></div>
    <section className="mt-12"><div className="flex items-end justify-between gap-5"><div><p className="eyebrow text-ink/45">Your purchases</p><h2 className="mt-3 font-display text-5xl">Order history</h2></div><Link href="/shop" className="text-[10px] uppercase tracking-[.15em] underline">Shop products</Link></div>
      {orders.length ? <div className="mt-8 grid gap-5 md:grid-cols-2">{orders.map(order => <article key={order.id} className="border border-ink/15 bg-bone p-6"><div className="flex justify-between gap-5"><div><p className="text-[10px] uppercase tracking-[.15em] text-burgundy">{statusLabels[order.status]}</p><h3 className="mt-2 font-display text-2xl">{order.id}</h3><p className="mt-1 text-xs text-ink/45">{new Date(order.createdAt).toLocaleDateString("en-NG", { dateStyle: "long" })}</p></div><p className="text-xs">{order.requiresQuote ? "Quote pending" : `${order.currency} ${order.subtotal.toLocaleString()}`}</p></div><ul className="mt-5 border-t border-ink/10 pt-4">{order.items.map((item, index) => <li key={`${item.slug}-${index}`} className="mb-2 text-sm">{item.quantity} × {item.name}</li>)}</ul></article>)}</div> : <div className="mt-8 border border-dashed border-ink/20 p-10 text-center"><p className="text-ink/55">You have not placed an order yet.</p><Link href="/shop" className="mt-6 inline-block bg-ink px-7 py-4 text-xs uppercase tracking-[.16em] text-ivory">Explore available products</Link></div>}
    </section>
    <section className="mt-16 border-t border-ink/15 pt-10"><p className="font-display text-3xl">Need something made especially for you?</p><Link href="/bespoke" className="mt-5 inline-block border-b border-ink/40 pb-2 text-[10px] uppercase tracking-[.15em]">Request a custom design</Link></section>
  </main>;
}
