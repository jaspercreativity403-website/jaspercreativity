import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getOrders, orderStorageReady, saveOrders } from "@/lib/orders";
import { getProducts } from "@/lib/products";
import type { CartItem, Currency, Order } from "@/lib/types";

export const dynamic = "force-dynamic";

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  if (!orderStorageReady()) return NextResponse.json({ error: "Ordering is temporarily unavailable. Please contact the studio directly." }, { status: 503 });
  const input = await request.json().catch(() => null) as {
    items?: CartItem[];
    currency?: Currency;
    website?: string;
    customer?: Record<string, unknown>;
  } | null;

  if (!input || input.website) return NextResponse.json({ error: "Unable to submit this order." }, { status: 400 });
  const customer = {
    fullName: text(input.customer?.fullName, 120),
    email: text(input.customer?.email, 180).toLowerCase(),
    phone: text(input.customer?.phone, 40),
    address: text(input.customer?.address, 240),
    city: text(input.customer?.city, 100),
    state: text(input.customer?.state, 100),
    country: text(input.customer?.country, 100),
    notes: text(input.customer?.notes, 800),
  };
  if (!customer.fullName || !customer.email.includes("@") || !customer.phone || !customer.address || !customer.city || !customer.country) {
    return NextResponse.json({ error: "Complete all required contact and delivery fields." }, { status: 400 });
  }

  const requested = Array.isArray(input.items) ? input.items.slice(0, 25) : [];
  const products = await getProducts();
  const items = requested.flatMap(item => {
    const product = products.find(candidate => candidate.slug === item.slug);
    const quantity = Math.min(20, Math.max(1, Math.floor(Number(item.quantity))));
    return product ? [{ slug: product.slug, name: product.name, quantity, unitPrice: product.price, dimensions: product.dimensions }] : [];
  });
  if (!items.length) return NextResponse.json({ error: "Your cart is empty or contains unavailable products." }, { status: 400 });

  const order: Order = {
    id: `JCL-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomBytes(3).toString("hex").toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "new",
    currency: ["USD", "EUR", "GBP", "NGN"].includes(input.currency ?? "") ? input.currency! : "USD",
    customer,
    items,
    subtotal: items.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
    requiresQuote: items.some(item => item.unitPrice <= 0),
  };
  const orders = await getOrders();
  orders.unshift(order);
  await saveOrders(orders.slice(0, 500));
  return NextResponse.json({ orderId: order.id, requiresQuote: order.requiresQuote }, { status: 201 });
}
