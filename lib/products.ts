import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import type { Product } from "./types";

const productsFile = path.join(process.cwd(), "data", "products.json");
const catalogPathname = "catalog/products.json";

async function localProducts(): Promise<Product[]> {
  const contents = await fs.readFile(productsFile, "utf8");
  return JSON.parse(contents) as Product[];
}

export async function getProducts(): Promise<Product[]> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { list } = await import("@vercel/blob");
    const { blobs } = await list({ prefix: catalogPathname, limit: 1 });
    const catalog = blobs.find(blob => blob.pathname === catalogPathname);
    if (catalog) {
      const response = await fetch(catalog.url, { cache: "no-store" });
      if (response.ok) return await response.json() as Product[];
    }
  }
  return localProducts();
}

export async function saveProducts(products: Product[]) {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    await put(catalogPathname, JSON.stringify(products, null, 2), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }
  if (process.env.NODE_ENV === "production") throw new Error("BLOB_READ_WRITE_TOKEN is required to save catalogue changes in production.");
  await fs.writeFile(productsFile, `${JSON.stringify(products, null, 2)}\n`, "utf8");
}

export async function getProduct(slug: string) {
  return (await getProducts()).find(product => product.slug === slug);
}
