"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Currency } from "@/lib/types";

type StoreContextValue = {
  cart: CartItem[];
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  addItem: (slug: string, quantity?: number) => void;
  updateItem: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  count: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrencyState] = useState<Currency>("NGN");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("jcl-cart");
      const savedCurrency = localStorage.getItem("jcl-currency") as Currency | null;
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedCurrency === "USD" || savedCurrency === "NGN") setCurrencyState(savedCurrency);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("jcl-cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    localStorage.setItem("jcl-currency", next);
  };

  const value = useMemo(() => ({
    cart,
    currency,
    setCurrency,
    addItem: (slug: string, quantity = 1) => setCart(items => {
      const found = items.find(item => item.slug === slug);
      return found ? items.map(item => item.slug === slug ? { ...item, quantity: item.quantity + quantity } : item) : [...items, { slug, quantity }];
    }),
    updateItem: (slug: string, quantity: number) => setCart(items => quantity <= 0 ? items.filter(item => item.slug !== slug) : items.map(item => item.slug === slug ? { ...item, quantity } : item)),
    removeItem: (slug: string) => setCart(items => items.filter(item => item.slug !== slug)),
    clearCart: () => setCart([]),
    count: cart.reduce((total, item) => total + item.quantity, 0)
  }), [cart, currency]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}
