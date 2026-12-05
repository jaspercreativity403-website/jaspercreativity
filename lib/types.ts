export type Currency = "USD" | "EUR" | "GBP" | "NGN";

export type Product = {
  slug: string;
  name: string;
  category: "Vessels" | "Sculptures";
  price: number;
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
