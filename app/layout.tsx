import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: { default: "Jasper Creativity Limited — Handcrafted Sculptural Works", template: "%s — Jasper Creativity Limited" },
  description: "Handcrafted vessels and sculptural works shaped and finished in Lagos, Nigeria, for collectors worldwide."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider><Header />{children}<Footer /></StoreProvider></body></html>;
}
