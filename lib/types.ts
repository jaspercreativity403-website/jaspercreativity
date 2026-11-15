export type Currency = "USD" | "EUR" | "GBP" | "NGN";

export type Product = {
  slug: string;
  name: string;
  category: "Vessels" | "Sculptures";
  price: number;
  image: string;
  imageAlt: string;
  detailImage?: string;
  material: string;
  dimensions: string;
  description: string;
  featured?: boolean;
};

export type CartItem = { slug: string; quantity: number };
