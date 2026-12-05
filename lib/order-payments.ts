import "server-only";

import { getOrders, saveOrders } from "./orders";
import type { PaystackTransaction } from "./paystack";

export async function recordSuccessfulPayment(transaction: PaystackTransaction) {
  if (transaction.status !== "success") return false;
  const orders = await getOrders();
  const order = orders.find(candidate => candidate.id === transaction.reference || candidate.id === transaction.metadata?.orderId);
  if (!order || order.requiresQuote) return false;

  const expectedAmount = Math.round(order.subtotal * 100);
  if (transaction.amount !== expectedAmount || transaction.currency !== order.currency) return false;

  if (order.payment?.status === "paid") return true;
  order.status = "paid";
  order.payment = {
    provider: "paystack",
    status: "paid",
    reference: transaction.reference,
    paidAt: transaction.paid_at ?? new Date().toISOString(),
  };
  await saveOrders(orders);
  return true;
}
