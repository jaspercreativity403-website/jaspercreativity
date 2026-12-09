import "server-only";

const fallbackNgnPerUsd = 1500;
let cachedRate: { value: number; expiresAt: number } | undefined;

export async function getNgnPerUsd() {
  if (cachedRate && cachedRate.expiresAt > Date.now()) return cachedRate.value;
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const data = await response.json() as { result?: string; rates?: { NGN?: number } };
    const rate = data.result === "success" ? data.rates?.NGN : undefined;
    if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) {
      cachedRate = { value: rate, expiresAt: Date.now() + 60 * 60 * 1000 };
      return rate;
    }
  } catch (error) {
    console.error("Unable to fetch NGN/USD exchange rate", error);
  }
  return cachedRate?.value ?? fallbackNgnPerUsd;
}

export async function convertProductsToUsd<T extends { price: number; priceNGN?: number }>(products: T[]) {
  const rate = await getNgnPerUsd();
  return products.map(product => ({
    ...product,
    price: typeof product.priceNGN === "number" && product.priceNGN > 0
      ? Math.round((product.priceNGN / rate) * 100) / 100
      : product.price,
  }));
}
