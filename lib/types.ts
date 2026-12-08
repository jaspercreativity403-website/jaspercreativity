export type Currency = "USD" | "NGN";

export type Product = {
  slug: string;
  name: string;
  category: "Vessels" | "Sculptures";
  /** Exact customer-facing price in USD. Zero means quote-only in USD. */
  price: number;
  /** Exact customer-facing price in NGN. Zero or omitted means quote-only in NGN. */
  priceNGN?: number;
  image: string;
  imageAlt: string;
  imagePresentation?: "cutout" | "photo";
  detailImage?: string;
  material: string;
  dimensions: string;
  description: string;
  featured?: boolean;
};

export type CartItem = { slug: string; quantity: number };

export type OrderLine = {
  slug: string;
  name: string;
  quantity: number;
  unitPrice: number;
  dimensions: string;
};

export type Order = {
  id: string;
  createdAt: string;
  updatedAt?: string;
  status: "new" | "pending_payment" | "paid" | "confirmed" | "completed" | "cancelled";
  currency: Currency;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    country: string;
    notes: string;
  };
  items: OrderLine[];
  subtotal: number;
  requiresQuote: boolean;
  payment?: {
    provider: "paystack";
    status: "pending" | "paid" | "failed";
    reference: string;
    paidAt?: string;
  };
};
