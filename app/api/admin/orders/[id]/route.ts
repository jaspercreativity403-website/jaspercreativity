import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getOrders, updateOrderStatus } from "@/lib/orders";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const editableStatuses: Order["status"][] = ["new", "pending_payment", "confirmed", "completed", "cancelled"];

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = decodeURIComponent((await params).id).trim().slice(0, 120);
  const input = await request.json().catch(() => null) as { status?: unknown } | null;
  const status = input?.status;
  if (!editableStatuses.includes(status as Order["status"])) {
    return NextResponse.json({ error: "Choose a valid order status." }, { status: 400 });
  }

  const current = (await getOrders()).find(order => order.id === id);
  if (!current) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  if (current.status === "paid" && status === "pending_payment") {
    return NextResponse.json({ error: "A verified payment cannot be changed back to pending." }, { status: 409 });
  }
  if (status === "pending_payment" && current.requiresQuote) {
    return NextResponse.json({ error: "Quote orders cannot be marked as awaiting online payment." }, { status: 409 });
  }

  const order = await updateOrderStatus(id, status as Order["status"]);
  return NextResponse.json({ order });
}
