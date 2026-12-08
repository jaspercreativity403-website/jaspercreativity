"use client";

import { formatProductPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useStore } from "./store-provider";

export function ProductPrice({ product, className }: { product: Product; className?: string }) {
  const { currency } = useStore();
  return <p className={className}>{formatProductPrice(product, currency)}</p>;
}
