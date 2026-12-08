import "server-only";

import nodemailer from "nodemailer";
import type { Order } from "./types";

let gmailTransport: ReturnType<typeof nodemailer.createTransport> | undefined;

function gmailSettings() {
  const user = process.env.GMAIL_USER?.trim();
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const to = process.env.ORDER_NOTIFICATION_EMAIL?.trim() || process.env.ADMIN_EMAIL?.trim() || user;
  return user && password && to ? { user, password, to } : null;
}

function transport(user: string, password: string) {
  if (!gmailTransport) {
    gmailTransport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass: password },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return gmailTransport;
}

function amount(order: Order) {
  if (order.requiresQuote) return "Quote required";
  return new Intl.NumberFormat(order.currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency",
    currency: order.currency,
    maximumFractionDigits: 0,
  }).format(order.subtotal);
}

function orderMessage(order: Order, heading: string, dashboardUrl?: string) {
  const products = order.items.map(item => `- ${item.quantity} × ${item.name} — ${item.dimensions}`).join("\n");
  const address = [order.customer.address, order.customer.city, order.customer.state, order.customer.country].filter(Boolean).join(", ");
  return `${heading}

Order: ${order.id}
Placed: ${new Date(order.createdAt).toLocaleString("en-NG", { dateStyle: "long", timeStyle: "short" })}
Status: ${order.status.replaceAll("_", " ")}
Total: ${amount(order)}

CUSTOMER
${order.customer.fullName}
${order.customer.email}
${order.customer.phone}

DELIVERY ADDRESS
${address}

PRODUCTS
${products}

CUSTOMER NOTE
${order.customer.notes || "No note supplied."}

${dashboardUrl ? `Open the order dashboard: ${dashboardUrl}/admin` : ""}`.trim();
}

async function sendOrderEmail(order: Order, kind: "new" | "paid", dashboardUrl?: string) {
  const settings = gmailSettings();
  if (!settings) return false;
  const paid = kind === "paid";
  const heading = paid ? "Payment received for a Jasper Creativity order." : "A new Jasper Creativity order has been placed.";
  try {
    await transport(settings.user, settings.password).sendMail({
      from: `Jasper Creativity Orders <${settings.user}>`,
      to: settings.to,
      replyTo: order.customer.email,
      subject: `${paid ? "Payment received" : "New order"}: ${order.id} — ${order.customer.fullName}`,
      text: orderMessage(order, heading, dashboardUrl),
      messageId: `<${kind}-${order.id}@jasper-creativity>`,
    });
    return true;
  } catch (error) {
    console.error(`Unable to send ${kind} order email for ${order.id}`, error);
    return false;
  }
}

export function sendNewOrderEmail(order: Order, dashboardUrl?: string) {
  return sendOrderEmail(order, "new", dashboardUrl);
}

export function sendPaymentReceivedEmail(order: Order) {
  const dashboardUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return sendOrderEmail(order, "paid", dashboardUrl);
}
