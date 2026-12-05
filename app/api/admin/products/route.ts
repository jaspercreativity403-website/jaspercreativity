import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getProducts, saveProducts } from "@/lib/products";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ products: await getProducts() });
}

function cleanText(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function PUT(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const input = await request.json().catch(() => null) as Partial<Product> | null;
  const slug = cleanText(input?.slug, 80);
  if (!slug) return NextResponse.json({ error: "A product slug is required." }, { status: 400 });

  const products = await getProducts();
  const index = products.findIndex(product => product.slug === slug);
  if (index < 0) return NextResponse.json({ error: "Product not found." }, { status: 404 });

  const current = products[index];
  const price = Number(input?.price ?? current.price);
  const updated: Product = {
    ...current,
    name: cleanText(input?.name, 100) || current.name,
    dimensions: cleanText(input?.dimensions, 160) || current.dimensions,
    description: cleanText(input?.description, 800) || current.description,
    material: cleanText(input?.material, 200) || current.material,
    image: cleanText(input?.image, 300) || current.image,
    imageAlt: cleanText(input?.imageAlt, 240) || current.imageAlt,
    price: Number.isFinite(price) && price >= 0 ? price : current.price,
    featured: Boolean(input?.featured),
  };
  products[index] = updated;
  await saveProducts(products);
  return NextResponse.json({ product: updated });
}
