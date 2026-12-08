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

function productSlug(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70);
}

export async function POST(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const input = await request.json().catch(() => null) as Partial<Product> | null;
  const name = cleanText(input?.name, 100);
  const dimensions = cleanText(input?.dimensions, 160);
  const description = cleanText(input?.description, 800);
  const image = cleanText(input?.image, 300);
  if (!name) return NextResponse.json({ error: "Enter a product name." }, { status: 400 });
  if (!image) return NextResponse.json({ error: "Upload a product photo before publishing." }, { status: 400 });
  if (!dimensions) return NextResponse.json({ error: "Enter the product measurements." }, { status: 400 });
  if (!description) return NextResponse.json({ error: "Enter a product description." }, { status: 400 });

  const products = await getProducts();
  const baseSlug = productSlug(name) || "product";
  let slug = baseSlug;
  let suffix = 2;
  while (products.some(product => product.slug === slug)) slug = `${baseSlug}-${suffix++}`;
  const price = Number(input?.price ?? 0);
  const priceNGN = Number(input?.priceNGN ?? 0);
  const product: Product = {
    slug,
    name,
    category: input?.category === "Sculptures" ? "Sculptures" : "Vessels",
    price: Number.isFinite(price) && price >= 0 ? price : 0,
    priceNGN: Number.isFinite(priceNGN) && priceNGN >= 0 ? priceNGN : 0,
    image,
    imageAlt: cleanText(input?.imageAlt, 240) || `${name} handcrafted by Jasper Creativity Limited`,
    material: cleanText(input?.material, 200) || "Hand-shaped Jasfirbs wood-abstract composite",
    dimensions,
    description,
    featured: Boolean(input?.featured),
  };
  products.push(product);
  await saveProducts(products);
  return NextResponse.json({ product }, { status: 201 });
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
  const priceNGN = Number(input?.priceNGN ?? current.priceNGN ?? 0);
  const updated: Product = {
    ...current,
    name: cleanText(input?.name, 100) || current.name,
    category: input?.category === "Sculptures" ? "Sculptures" : "Vessels",
    dimensions: cleanText(input?.dimensions, 160) || current.dimensions,
    description: cleanText(input?.description, 800) || current.description,
    material: cleanText(input?.material, 200) || current.material,
    image: cleanText(input?.image, 300) || current.image,
    imageAlt: cleanText(input?.imageAlt, 240) || current.imageAlt,
    price: Number.isFinite(price) && price >= 0 ? price : current.price,
    priceNGN: Number.isFinite(priceNGN) && priceNGN >= 0 ? priceNGN : current.priceNGN,
    featured: Boolean(input?.featured),
  };
  products[index] = updated;
  await saveProducts(products);
  return NextResponse.json({ product: updated });
}
