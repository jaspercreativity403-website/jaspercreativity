import { rates } from "./data";
import type { Currency } from "./types";

export function formatPrice(usd: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "NGN" ? 0 : 0
  }).format(usd * rates[currency]);
}
