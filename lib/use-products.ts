"use client";

import { useEffect, useState } from "react";
import { products as fallbackProducts } from "./data";
import type { Product } from "./types";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/products", { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : Promise.reject(new Error("Unable to load catalogue")))
      .then((result: { products?: Product[] }) => {
        if (Array.isArray(result.products)) setProducts(result.products);
      })
      .catch(error => {
        if (error instanceof DOMException && error.name === "AbortError") return;
      });
    return () => controller.abort();
  }, []);

  return products;
}
