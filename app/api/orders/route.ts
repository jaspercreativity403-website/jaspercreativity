import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { orderStorageReady, saveOrder } from "@/lib/orders";
import { initializePaystackTransaction, paystackIsConfigured } from "@/lib/paystack";
import { getProducts } from "@/lib/products";
import { productPrice } from "@/lib/format";
import { sendNewOrderEmail } from "@/lib/order-email";
import { convertProductsToUsd } from "@/lib/exchange-rate";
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

  const currency = ["USD", "NGN"].includes(input.currency ?? "") ? input.currency! : "NGN";
  const requested = Array.isArray(input.items) ? input.items.slice(0, 25) : [];
  const products = await convertProductsToUsd(await getProducts());
  const items = requested.flatMap(item => {
    const product = products.find(candidate => candidate.slug === item.slug);
    const quantity = Math.min(20, Math.max(1, Math.floor(Number(item.quantity))));
    return product ? [{ slug: product.slug, name: product.name, quantity, unitPrice: productPrice(product, currency), dimensions: product.dimensions }] : [];
  });
  if (!items.length) return NextResponse.json({ error: "Your cart is empty or contains unavailable products." }, { status: 400 });

  const subtotal = Math.round(items.reduce((total, item) => total + item.unitPrice * item.quantity, 0) * 100) / 100;
  const requiresQuote = items.some(item => item.unitPrice <= 0);
  if (!requiresQuote && !paystackIsConfigured()) {
    return NextResponse.json({ error: "Secure payment is temporarily unavailable. Please contact the studio directly." }, { status: 503 });
  }
  const order: Order = {
    id: `JCL-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomBytes(3).toString("hex").toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: requiresQuote ? "new" : "pending_payment",
    currency,
    customer,
    items,
    subtotal,
    requiresQuote,
    ...(!requiresQuote && { payment: { provider: "paystack" as const, status: "pending" as const, reference: "" } }),
  };
  if (order.payment) order.payment.reference = order.id;
  await saveOrder(order);
  await sendNewOrderEmail(order, new URL(request.url).origin);
  if (requiresQuote) return NextResponse.json({ orderId: order.id, requiresQuote: true }, { status: 201 });

  try {
    const origin = new URL(request.url).origin;
    const transaction = await initializePaystackTransaction({
      email: customer.email,
      amount: Math.round(subtotal * 100),
      currency,
      reference: order.id,
      callbackUrl: `${origin}/checkout/verify`,
    });
    if (transaction.reference !== order.id || !transaction.authorization_url.startsWith("https://checkout.paystack.com/")) {
      throw new Error("Paystack returned an invalid checkout response.");
    }
    return NextResponse.json({ orderId: order.id, requiresQuote: false, authorizationUrl: transaction.authorization_url }, { status: 201 });
  } catch (error) {
    console.error("Unable to initialize Paystack transaction", error);
    return NextResponse.json({ error: "Your order was saved, but secure payment could not be started. Please contact the studio with your order number." }, { status: 502 });
  }
}
