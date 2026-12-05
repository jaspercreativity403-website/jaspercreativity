import type { MetadataRoute } from "next";
import { products } from "@/lib/data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/collections", "/about", "/bespoke", "/cart", "/checkout", "/faq", "/ordering"];
  return [
    ...pages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" || path === "/shop" ? "weekly" as const : "monthly" as const,
      priority: path === "" ? 1 : path === "/shop" ? 0.9 : 0.7
    })),
    ...products.map((product) => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8
    }))
  ];
}
