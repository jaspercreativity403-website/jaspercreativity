import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getProducts } from "@/lib/products";
import { getOrders, orderStorageReady } from "@/lib/orders";
import { OrdersDashboard } from "./orders-dashboard";
import { AdminProducts } from "./products-editor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!await isAdmin()) redirect("/admin/login");
  const [products, orders] = await Promise.all([getProducts(), getOrders()]);
  return <main className="min-h-screen bg-bone pb-32 pt-32">
    <div className="page-shell">
      <p className="eyebrow text-ink/45">Jasper Creativity Limited</p>
      <div className="mt-4 flex flex-col gap-7 border-b border-ink/15 pb-10 md:flex-row md:items-end md:justify-between">
        <div><h1 className="font-display text-6xl md:text-8xl">Studio dashboard</h1><p className="mt-5 max-w-2xl leading-7 text-ink/60">Receive customer orders, contact buyers, track fulfilment and manage the public catalogue in one place.</p></div>
        <form action="/api/admin/logout" method="post"><button className="border border-ink/20 px-6 py-3 text-[10px] uppercase tracking-[.16em]">Log out</button></form>
      </div>
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow text-ink/45">Customer orders</p><h2 className="mt-3 font-display text-5xl">Orders <sup className="text-lg text-ink/35">{orders.length}</sup></h2></div>{!orderStorageReady() && <p className="max-w-md text-sm text-burgundy">Connect a private Blob store before accepting production orders.</p>}</div>
        {orders.length ? <OrdersDashboard initialOrders={orders} /> : <div className="mt-8 border border-dashed border-ink/20 p-10 text-center text-sm text-ink/50">New website orders will appear here automatically after checkout.</div>}
      </section>
      <section className="mt-20 border-t border-ink/15 pt-12"><p className="eyebrow text-ink/45">Catalogue management</p><h2 className="mt-3 font-display text-5xl">Products</h2><AdminProducts initialProducts={products} /></section>
    </div>
  </main>;
}
