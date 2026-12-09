import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";
import { convertProductsToUsd } from "@/lib/exchange-rate";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ products: await convertProductsToUsd(await getProducts()) }, {
    headers: { "Cache-Control": "no-store" },
  });
}
