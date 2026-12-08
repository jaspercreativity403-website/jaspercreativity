import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import { database } from "./mongodb";
import type { Order } from "./types";

const localOrdersFile = path.join(process.cwd(), "data", "orders.json");
const privateOrdersPath = "private/orders.json";

async function localOrders(): Promise<Order[]> {
  try {
    return JSON.parse(await fs.readFile(localOrdersFile, "utf8")) as Order[];
  } catch {
    return [];
  }
}

export function orderStorageReady() {
  return process.env.NODE_ENV !== "production" || Boolean(process.env.MONGODB_URI) || Boolean(process.env.BLOB_STORE_ID);
}

export async function getOrders(): Promise<Order[]> {
  if (process.env.MONGODB_URI) {
    const orders = await (await database()).collection<Order>("orders")
      .find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .limit(500)
      .toArray();
    return orders as Order[];
  }
  if (process.env.BLOB_STORE_ID) {
    const { get } = await import("@vercel/blob");
    const result = await get(privateOrdersPath, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return [];
    return await new Response(result.stream).json() as Order[];
  }
  return localOrders();
}

export async function saveOrders(orders: Order[]) {
  if (process.env.MONGODB_URI) {
    if (!orders.length) return;
    await (await database()).collection<Order>("orders").bulkWrite(
      orders.map(order => ({ replaceOne: { filter: { id: order.id }, replacement: order, upsert: true } })),
      { ordered: false },
    );
    return;
  }
  if (process.env.BLOB_STORE_ID) {
    const { put } = await import("@vercel/blob");
    await put(privateOrdersPath, JSON.stringify(orders, null, 2), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }
  if (process.env.NODE_ENV === "production") throw new Error("Private order storage is not configured.");
  await fs.writeFile(localOrdersFile, `${JSON.stringify(orders, null, 2)}\n`, "utf8");
}

export async function saveOrder(order: Order) {
  if (process.env.MONGODB_URI) {
    await (await database()).collection<Order>("orders").replaceOne({ id: order.id }, order, { upsert: true });
    return;
  }
  const orders = await getOrders();
  const existing = orders.findIndex(candidate => candidate.id === order.id);
  if (existing >= 0) orders[existing] = order;
  else orders.unshift(order);
  await saveOrders(orders.slice(0, 500));
}

export async function updateOrderStatus(id: string, status: Order["status"]): Promise<Order | null> {
  const updatedAt = new Date().toISOString();
  if (process.env.MONGODB_URI) {
    const result = await (await database()).collection<Order>("orders").findOneAndUpdate(
      { id },
      { $set: { status, updatedAt } },
      { returnDocument: "after", projection: { _id: 0 } },
    );
    return result as Order | null;
  }

  const orders = await getOrders();
  const index = orders.findIndex(order => order.id === id);
  if (index < 0) return null;
  orders[index] = { ...orders[index], status, updatedAt };
  await saveOrders(orders.slice(0, 500));
  return orders[index];
}
