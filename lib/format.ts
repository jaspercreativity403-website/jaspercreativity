import type { Currency, Product } from "./types";

export function productPrice(product: Pick<Product, "price" | "priceNGN">, currency: Currency) {
  const amount = currency === "NGN" ? product.priceNGN : product.price;
  return typeof amount === "number" && Number.isFinite(amount) && amount > 0 ? amount : 0;
}

export function formatPrice(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "NGN" ? 0 : 0
  }).format(amount);
}

export function formatProductPrice(product: Pick<Product, "price" | "priceNGN">, currency: Currency, quantity = 1) {
  const amount = productPrice(product, currency);
  return amount > 0 ? formatPrice(amount * quantity, currency) : "Price on enquiry";
}
