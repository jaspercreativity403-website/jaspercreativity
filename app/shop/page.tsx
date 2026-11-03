import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "./shop-client";

export const metadata: Metadata = { title: "Shop", description: "Explore sculptural vessels, furniture and objects by Jasper Creativity Limited." };
export default function ShopPage() { return <Suspense fallback={<main className="page-shell min-h-screen pt-44"><p className="eyebrow text-ink/50">Loading collection…</p></main>}><ShopClient /></Suspense>; }
