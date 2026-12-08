import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

const paystackBaseUrl = "https://api.paystack.co";

type PaystackResponse<T> = {
  status: boolean;
  message: string;
  data: T;
};

export type PaystackTransaction = {
  reference: string;
  status: string;
  amount: number;
  currency: string;
  paid_at?: string | null;
  metadata?: { orderId?: string } | null;
};

function secretKey() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("PAYSTACK_SECRET_KEY is not configured.");
  return key;
}

export function paystackIsConfigured() {
  return Boolean(process.env.PAYSTACK_SECRET_KEY);
}

async function paystackRequest<T>(pathname: string, init?: RequestInit) {
  const response = await fetch(`${paystackBaseUrl}${pathname}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${secretKey()}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const result = await response.json().catch(() => null) as PaystackResponse<T> | null;
  if (!response.ok || !result?.status) {
    throw new Error(result?.message || "Paystack request failed.");
  }
  return result.data;
}

export async function initializePaystackTransaction(input: {
  email: string;
  amount: number;
  currency: string;
  reference: string;
  callbackUrl: string;
}) {
  if (!Number.isSafeInteger(input.amount) || input.amount <= 0) {
    throw new Error("Paystack amount must be a positive integer in the currency subunit.");
  }
  if (!/^[A-Z]{3}$/.test(input.currency)) throw new Error("Paystack currency is invalid.");
  if (!input.reference || input.reference.length > 100) throw new Error("Paystack reference is invalid.");

  return paystackRequest<{ authorization_url: string; access_code: string; reference: string }>("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({
      email: input.email,
      amount: input.amount,
      currency: input.currency,
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: { orderId: input.reference },
    }),
  });
}

export function verifyPaystackTransaction(reference: string) {
  if (!reference || reference.length > 100) throw new Error("Paystack reference is invalid.");
  return paystackRequest<PaystackTransaction>(`/transaction/verify/${encodeURIComponent(reference)}`);
}

function safeHexEqual(expected: Buffer, candidate: string) {
  if (!/^[0-9a-f]{128}$/i.test(candidate)) return false;
  const actual = Buffer.from(candidate, "hex");
  return actual.length === expected.length && timingSafeEqual(expected, actual);
}

function verifySigningSecret(rawBody: string, header: string) {
  const signingSecret = process.env.PAYSTACK_WEBHOOK_SECRET;
  if (!signingSecret) return false;
  const fields = header.split(",").map(field => field.trim());
  const timestamp = fields.find(field => field.startsWith("t="))?.slice(2);
  const signatures = fields.filter(field => field.startsWith("v1=")).map(field => field.slice(3).split(":", 2)[1]).filter(Boolean);
  const signedAt = Number(timestamp);
  if (!timestamp || !Number.isFinite(signedAt) || Math.abs(Date.now() / 1000 - signedAt) > 300) return false;
  const expected = createHmac("sha512", signingSecret).update(`${timestamp}.${rawBody}`).digest();
  return signatures.some(signature => safeHexEqual(expected, signature));
}

export function verifyPaystackWebhook(rawBody: string, headers: Headers) {
  const currentSignature = headers.get("paystack-signature");
  if (currentSignature && verifySigningSecret(rawBody, currentSignature)) return true;

  const legacySignature = headers.get("x-paystack-signature") ?? "";
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) return false;
  const expected = createHmac("sha512", key).update(rawBody).digest();
  return safeHexEqual(expected, legacySignature);
}
