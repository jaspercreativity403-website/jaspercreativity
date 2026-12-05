import { NextResponse } from "next/server";
import { recordSuccessfulPayment } from "@/lib/order-payments";
import { verifyPaystackWebhook, type PaystackTransaction } from "@/lib/paystack";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const rawBody = await request.text();
  if (!verifyPaystackWebhook(rawBody, request.headers)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as { event?: string; data?: PaystackTransaction };
  if (payload.event === "charge.success" && payload.data) {
    await recordSuccessfulPayment(payload.data);
  }
  return NextResponse.json({ received: true });
}
