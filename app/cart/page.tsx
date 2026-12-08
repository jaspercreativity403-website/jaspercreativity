"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/store-provider";
import { formatPrice, productPrice } from "@/lib/format";
import { useProducts } from "@/lib/use-products";

export default function CartPage() {
  const { cart, currency, updateItem, removeItem } = useStore();
  const products = useProducts();
  const rows = cart.map(item => ({ ...item, product: products.find(p => p.slug === item.slug)! })).filter(x => x.product);
  const subtotal = rows.reduce((sum,row)=>sum + productPrice(row.product, currency) * row.quantity,0);
  const requiresQuote = rows.some(row => productPrice(row.product, currency) <= 0);

  return <main className="page-shell min-h-[75vh] pb-32 pt-36 md:pt-44">
    <p className="eyebrow text-ink/50">Your selection</p>
    <h1 className="mt-4 font-display text-7xl md:text-9xl">Cart <sup className="text-2xl text-ink/35">{rows.length}</sup></h1>
    {rows.length === 0 ? <div className="mt-16 border-t border-ink/15 py-20 text-center"><p className="font-display text-4xl">Your cart is waiting for a form.</p><Link href="/shop" className="mt-8 inline-block bg-ink px-8 py-4 text-xs uppercase tracking-[.18em] text-ivory">Explore the collection</Link></div> :
      <div className="mt-14 grid gap-14 lg:grid-cols-[1.35fr_.65fr]">
        <div className="border-t border-ink/15">{rows.map(({product,quantity})=><div key={product.slug} className="grid grid-cols-[7rem_1fr] gap-5 border-b border-ink/15 py-6 sm:grid-cols-[9rem_1fr_auto]">
          <div className="relative aspect-[4/5] bg-bone"><Image src={product.image} alt={product.imageAlt} fill sizes="150px" className="object-contain p-2" /></div>
          <div><Link href={`/product/${product.slug}`} className="font-display text-2xl">{product.name}</Link><p className="mt-2 text-xs uppercase tracking-[.14em] text-ink/45">{product.category}</p><div className="mt-6 flex w-fit items-center border border-ink/20"><button className="px-3 py-2" onClick={()=>updateItem(product.slug,quantity-1)} aria-label="Decrease quantity">−</button><span className="px-2 text-sm">{quantity}</span><button className="px-3 py-2" onClick={()=>updateItem(product.slug,quantity+1)} aria-label="Increase quantity">+</button></div><button onClick={()=>removeItem(product.slug)} className="mt-4 text-[10px] uppercase tracking-[.15em] text-ink/45 underline">Remove</button></div>
          <p className="text-sm sm:text-right">{productPrice(product, currency) > 0 ? formatPrice(productPrice(product, currency) * quantity, currency) : "On enquiry"}</p>
        </div>)}</div>
        <aside className="h-fit bg-bone p-7 md:p-10">
          <h2 className="font-display text-3xl">Selection summary</h2>
          <div className="mt-8 flex justify-between border-y border-ink/15 py-5 text-sm"><span>{requiresQuote ? "Pricing" : "Subtotal"}</span><span>{requiresQuote ? "Confirmed on enquiry" : formatPrice(subtotal,currency)}</span></div>
          <p className="mt-5 text-xs leading-5 text-ink/50">Proceed to checkout to place an order for these available products. Shipping, availability and payment are confirmed by the studio.</p>
          <Link href="/checkout" className="mt-8 block w-full bg-ink px-5 py-5 text-center text-xs uppercase tracking-[.16em] text-ivory">Proceed to checkout</Link>
          <Link href="/bespoke" className="mt-4 block w-full border border-ink/20 px-5 py-4 text-center text-xs uppercase tracking-[.16em]">Request a custom design</Link>
          <Link href="/ordering" className="mt-5 block text-center text-[10px] uppercase tracking-[.15em] text-ink/50 underline">How ordering works</Link>
          <p className="mt-5 text-[10px] uppercase leading-5 tracking-[.12em] text-ink/40">Prices and payment are processed in {currency}</p>
        </aside>
      </div>}
  </main>;
}
