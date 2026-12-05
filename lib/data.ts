import productData from "@/data/products.json";
import type { Product } from "./types";

// Client-side fallback data for the cart and bespoke preview. Public catalogue
// pages read data/products.json at request time so admin edits appear immediately.
export const products = productData as Product[];

export const collections = products.map((product, index) => ({
  title: product.name,
  eyebrow: ["Burgundy rhythm", "Quiet poise", "Gilded geometry", "Soft colour", "Orange energy", "Silver study", "Grounded form", "Collective form"][index],
  image: product.image,
  href: `/product/${product.slug}`,
}));

const configuredNgnRate = Number(process.env.NEXT_PUBLIC_NGN_PER_USD ?? "1600");

export const rates = {
  USD: 1,
  NGN: Number.isFinite(configuredNgnRate) && configuredNgnRate > 0 ? configuredNgnRate : 1600,
} as const;
