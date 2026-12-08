import "server-only";

import { getOrders, saveOrder } from "./orders";
import { sendPaymentReceivedEmail } from "./order-email";
import type { PaystackTransaction } from "./paystack";

export async function recordSuccessfulPayment(transaction: PaystackTransaction) {
  if (transaction.status !== "success") return false;
  const orders = await getOrders();
  const order = orders.find(candidate => candidate.id === transaction.reference);
  if (!order || order.requiresQuote || !order.payment || order.payment.reference !== transaction.reference) return false;

  if (transaction.metadata?.orderId && transaction.metadata.orderId !== order.id) return false;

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
  await saveOrder(order);
  await sendPaymentReceivedEmail(order);
  return true;
}
