import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getProducts } from "@/lib/products";
import { getOrders, orderStorageReady } from "@/lib/orders";
import { AdminProducts } from "./products-editor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!await isAdmin()) redirect("/admin/login");
  const [products, orders] = await Promise.all([getProducts(), getOrders()]);
  return <main className="min-h-screen bg-bone pb-32 pt-32">
    <div className="page-shell">
      <p className="eyebrow text-ink/45">Jasper Creativity Limited</p>
      <div className="mt-4 flex flex-col gap-7 border-b border-ink/15 pb-10 md:flex-row md:items-end md:justify-between">
        <div><h1 className="font-display text-6xl md:text-8xl">Product admin</h1><p className="mt-5 max-w-2xl leading-7 text-ink/60">Update the public catalogue. Changes are published as soon as you save each product.</p></div>
        <form action="/api/admin/logout" method="post"><button className="border border-ink/20 px-6 py-3 text-[10px] uppercase tracking-[.16em]">Log out</button></form>
      </div>
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow text-ink/45">Customer orders</p><h2 className="mt-3 font-display text-5xl">Orders <sup className="text-lg text-ink/35">{orders.length}</sup></h2></div>{!orderStorageReady() && <p className="max-w-md text-sm text-burgundy">Connect a private Blob store before accepting production orders.</p>}</div>
        {orders.length ? <div className="mt-8 grid gap-5 xl:grid-cols-2">{orders.map(order => <article key={order.id} className="border border-ink/15 bg-ivory p-6 md:p-8"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[.15em] text-burgundy">{order.status}</p><h3 className="mt-2 font-display text-3xl">{order.id}</h3><p className="mt-1 text-xs text-ink/45">{new Date(order.createdAt).toLocaleString("en-NG")}</p></div><p className="text-sm">{order.requiresQuote ? "Price confirmation required" : `${order.currency} ${order.subtotal.toLocaleString()}`}</p></div><div className="mt-6 grid gap-5 border-t border-ink/10 pt-5 md:grid-cols-2"><div><p className="text-sm font-semibold">{order.customer.fullName}</p><a className="mt-1 block text-sm text-ink/60" href={`mailto:${order.customer.email}`}>{order.customer.email}</a><a className="mt-1 block text-sm text-ink/60" href={`tel:${order.customer.phone}`}>{order.customer.phone}</a><p className="mt-3 text-sm leading-6 text-ink/60">{order.customer.address}<br />{order.customer.city}{order.customer.state ? `, ${order.customer.state}` : ""}<br />{order.customer.country}</p></div><div><ul className="space-y-3">{order.items.map(item => <li key={item.slug} className="text-sm"><span className="font-semibold">{item.quantity} × {item.name}</span><br /><span className="text-xs text-ink/45">{item.dimensions}</span></li>)}</ul>{order.customer.notes && <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-6 text-ink/60">{order.customer.notes}</p>}</div></div></article>)}</div> : <div className="mt-8 border border-dashed border-ink/20 p-10 text-center text-sm text-ink/50">New website orders will appear here.</div>}
      </section>
      <section className="mt-20 border-t border-ink/15 pt-12"><p className="eyebrow text-ink/45">Catalogue management</p><h2 className="mt-3 font-display text-5xl">Products</h2><AdminProducts initialProducts={products} /></section>
    </div>
  </main>;
}
