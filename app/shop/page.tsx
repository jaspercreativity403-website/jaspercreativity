import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/products";
import { convertProductsToUsd } from "@/lib/exchange-rate";
import ShopClient from "./shop-client";

export const metadata: Metadata = { title: "Collection", description: "Explore handcrafted sculptural works by Jasper Creativity Limited." };
export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const products = await convertProductsToUsd(await getProducts());
  return <Suspense fallback={<main className="page-shell min-h-screen pt-44"><p className="eyebrow text-ink/50">Loading collection…</p></main>}><ShopClient products={products} /></Suspense>;
}
