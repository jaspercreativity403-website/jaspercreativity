"use client";

import { useMemo, useState } from "react";
import type { Order } from "@/lib/types";

type Filter = "all" | "attention" | "active" | "completed" | "cancelled";

const statusLabels: Record<Order["status"], string> = {
  new: "New order",
  pending_payment: "Awaiting payment",
  paid: "Payment received",
  confirmed: "Confirmed / preparing",
  completed: "Completed",
  cancelled: "Cancelled",
};

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "attention", label: "Needs attention" },
  { value: "active", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function matchesFilter(order: Order, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "attention") return order.status === "new" || order.status === "paid";
  if (filter === "active") return order.status === "pending_payment" || order.status === "confirmed";
  return order.status === filter;
}

function money(order: Order) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: order.currency, maximumFractionDigits: 2 }).format(order.subtotal);
}

function whatsappLink(phone: string, orderId: string) {
  const number = phone.replace(/\D/g, "");
  const message = encodeURIComponent(`Hello, this is Jasper Creativity regarding your order ${orderId}.`);
  return number ? `https://wa.me/${number}?text=${message}` : `https://wa.me/?text=${message}`;
}

function statusOptions(order: Order): Order["status"][] {
  if (order.status === "completed") return ["completed"];
  if (order.status === "cancelled") return ["cancelled"];
  if (order.status === "pending_payment") return ["pending_payment", "cancelled"];
  if (order.status === "paid") return ["paid", "confirmed", "completed", "cancelled"];
  if (order.status === "new") return ["new", "confirmed", "completed", "cancelled"];
  return ["confirmed", "completed", "cancelled"];
}

export function OrdersDashboard({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState<Filter>("all");
  const [saving, setSaving] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, string>>({});
  const visible = useMemo(() => orders.filter(order => matchesFilter(order, filter)), [orders, filter]);
  const attention = orders.filter(order => order.status === "new" || order.status === "paid").length;
  const preparing = orders.filter(order => order.status === "confirmed").length;
  const completed = orders.filter(order => order.status === "completed").length;

  async function updateStatus(order: Order, status: Order["status"]) {
    if (status === order.status) return;
    setSaving(order.id);
    setMessages(current => ({ ...current, [order.id]: "Saving…" }));
    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(order.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json().catch(() => null) as { order?: Order; error?: string } | null;
      if (!response.ok || !result?.order) {
        setMessages(current => ({ ...current, [order.id]: result?.error ?? "Could not update this order." }));
        return;
      }
      setOrders(current => current.map(candidate => candidate.id === order.id ? result.order! : candidate));
      setMessages(current => ({ ...current, [order.id]: "Status updated." }));
    } catch {
      setMessages(current => ({ ...current, [order.id]: "Connection failed. Please try again." }));
    } finally {
      setSaving(null);
    }
  }

  return <div className="mt-8">
    <div className="grid gap-3 sm:grid-cols-3">
      <button type="button" onClick={() => setFilter("attention")} className="border border-ink/15 bg-ivory p-5 text-left transition hover:border-burgundy"><span className="block font-display text-4xl text-burgundy">{attention}</span><span className="mt-1 block text-[10px] uppercase tracking-[.15em] text-ink/50">Needs attention</span></button>
      <button type="button" onClick={() => setFilter("active")} className="border border-ink/15 bg-ivory p-5 text-left transition hover:border-burgundy"><span className="block font-display text-4xl">{preparing}</span><span className="mt-1 block text-[10px] uppercase tracking-[.15em] text-ink/50">Being prepared</span></button>
      <button type="button" onClick={() => setFilter("completed")} className="border border-ink/15 bg-ivory p-5 text-left transition hover:border-burgundy"><span className="block font-display text-4xl">{completed}</span><span className="mt-1 block text-[10px] uppercase tracking-[.15em] text-ink/50">Completed</span></button>
    </div>

    <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter orders">{filters.map(item => <button key={item.value} type="button" onClick={() => setFilter(item.value)} className={`border px-4 py-2 text-[10px] uppercase tracking-[.13em] ${filter === item.value ? "border-ink bg-ink text-ivory" : "border-ink/15 bg-transparent text-ink/60"}`}>{item.label}</button>)}</div>

    {visible.length ? <div className="mt-6 grid gap-5 xl:grid-cols-2">{visible.map(order => <article key={order.id} className="border border-ink/15 bg-ivory p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><p className="text-[10px] uppercase tracking-[.15em] text-burgundy">{statusLabels[order.status]}</p><h3 className="mt-2 font-display text-3xl">{order.id}</h3><p className="mt-1 text-xs text-ink/45">{new Date(order.createdAt).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</p></div>
        <div className="text-right"><p className="text-sm font-semibold">{order.requiresQuote ? "Quote required" : money(order)}</p>{order.payment && <p className="mt-1 text-[10px] uppercase tracking-[.12em] text-ink/45">Payment: {order.payment.status}</p>}</div>
      </div>
      <div className="mt-6 grid gap-5 border-t border-ink/10 pt-5 md:grid-cols-2">
        <div><p className="text-sm font-semibold">{order.customer.fullName}</p><a className="mt-1 block text-sm text-ink/60 underline decoration-ink/20" href={`mailto:${order.customer.email}?subject=${encodeURIComponent(`Your Jasper Creativity order ${order.id}`)}`}>{order.customer.email}</a><a className="mt-1 block text-sm text-ink/60 underline decoration-ink/20" href={`tel:${order.customer.phone}`}>{order.customer.phone}</a><p className="mt-3 text-sm leading-6 text-ink/60">{order.customer.address}<br />{order.customer.city}{order.customer.state ? `, ${order.customer.state}` : ""}<br />{order.customer.country}</p><div className="mt-4 flex flex-wrap gap-2"><a href={whatsappLink(order.customer.phone, order.id)} target="_blank" rel="noreferrer" className="border border-ink/15 px-3 py-2 text-[9px] uppercase tracking-[.13em]">Message on WhatsApp</a><a href={`mailto:${order.customer.email}?subject=${encodeURIComponent(`Your Jasper Creativity order ${order.id}`)}`} className="border border-ink/15 px-3 py-2 text-[9px] uppercase tracking-[.13em]">Send email</a></div></div>
        <div><ul className="space-y-3">{order.items.map((item, index) => <li key={`${item.slug}-${index}`} className="text-sm"><span className="font-semibold">{item.quantity} × {item.name}</span><br /><span className="text-xs text-ink/45">{item.dimensions}</span></li>)}</ul>{order.customer.notes && <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-6 text-ink/60"><span className="mb-1 block text-[9px] uppercase tracking-[.14em] text-ink/40">Customer note</span>{order.customer.notes}</p>}</div>
      </div>
      <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <label className="text-[9px] uppercase tracking-[.14em] text-ink/45">Order status<select value={order.status} disabled={saving === order.id} onChange={event => updateStatus(order, event.target.value as Order["status"])} className="mt-2 block min-w-56 border border-ink/20 bg-bone px-3 py-3 text-xs normal-case tracking-normal text-ink outline-none disabled:opacity-50">{statusOptions(order).map(status => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></label>
        <p aria-live="polite" className="text-xs text-ink/50">{messages[order.id]}</p>
      </div>
    </article>)}</div> : <div className="mt-6 border border-dashed border-ink/20 p-10 text-center text-sm text-ink/50">No orders match this filter.</div>}
  </div>;
}
