import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: { default: "Jasper Creativity Limited — Sculptural Design", template: "%s — Jasper Creativity Limited" },
  description: "Collectible sculptural furniture, vessels and objects shaped by imagination in Lagos, Nigeria."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider><Header />{children}<Footer /></StoreProvider></body></html>;
}
