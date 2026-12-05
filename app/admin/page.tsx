import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getProducts } from "@/lib/products";
import { AdminProducts } from "./products-editor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!await isAdmin()) redirect("/admin/login");
  const products = await getProducts();
  return <main className="min-h-screen bg-bone pb-32 pt-32">
    <div className="page-shell">
      <p className="eyebrow text-ink/45">Jasper Creativity Limited</p>
      <div className="mt-4 flex flex-col gap-7 border-b border-ink/15 pb-10 md:flex-row md:items-end md:justify-between">
        <div><h1 className="font-display text-6xl md:text-8xl">Product admin</h1><p className="mt-5 max-w-2xl leading-7 text-ink/60">Update the public catalogue. Changes are published as soon as you save each product.</p></div>
        <form action="/api/admin/logout" method="post"><button className="border border-ink/20 px-6 py-3 text-[10px] uppercase tracking-[.16em]">Log out</button></form>
      </div>
      <AdminProducts initialProducts={products} />
    </div>
  </main>;
}
