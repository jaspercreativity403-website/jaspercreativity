import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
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
  return process.env.NODE_ENV !== "production" || Boolean(process.env.BLOB_STORE_ID);
}

export async function getOrders(): Promise<Order[]> {
  if (process.env.BLOB_STORE_ID) {
    const { get } = await import("@vercel/blob");
    const result = await get(privateOrdersPath, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return [];
    return await new Response(result.stream).json() as Order[];
  }
  return localOrders();
}

export async function saveOrders(orders: Order[]) {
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
