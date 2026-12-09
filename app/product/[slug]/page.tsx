import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductArtwork } from "@/components/product-artwork";
import { ProductCard } from "@/components/product-card";
import { ProductPrice } from "@/components/product-price";
import { getProducts } from "@/lib/products";
import { convertProductsToUsd } from "@/lib/exchange-rate";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = await convertProductsToUsd(await getProducts());
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();
  const related = products.filter(item => item.slug !== product.slug && item.category === product.category).slice(0, 3);

  return <main className="pb-32 pt-28"><div className="page-shell grid gap-10 lg:grid-cols-[1.35fr_.65fr]">
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#ddd0bb] sm:col-span-2"><span className="absolute left-8 top-5 font-display text-[10rem] text-ink/[.05]">JCL</span><ProductArtwork product={product} priority sizes="(max-width:1024px) 100vw, 65vw" imageClassName="object-contain p-8 drop-shadow-[0_35px_28px_rgba(40,25,16,.2)] md:p-12" /></div>
      <div className="relative aspect-square overflow-hidden bg-bone"><Image src={product.detailImage ?? product.image} alt={`Alternate view of ${product.name}`} fill sizes="33vw" className={product.detailImage ? "object-contain p-8" : "scale-[1.35] object-contain object-center p-10"} /></div>
      <div className="relative aspect-square overflow-hidden bg-ink"><Image src={product.image} alt={`Silhouette of ${product.name}`} fill sizes="33vw" className="object-contain p-12 drop-shadow-[0_24px_20px_rgba(0,0,0,.4)]" /></div>
    </div>
    <aside className="lg:sticky lg:top-28 lg:h-fit">
      <p className="eyebrow text-ink/50">{product.category} · Hand-finished</p>
      <h1 className="mt-4 font-display text-5xl leading-[.95] md:text-7xl">{product.name}</h1>
      <ProductPrice product={product} className="mt-5 text-lg" />
      <p className="mt-8 leading-7 text-ink/65">{product.description}</p>
      <AddToCart slug={product.slug} />
      <dl className="mt-10 border-t border-ink/15 text-sm">
        <div className="grid grid-cols-3 border-b border-ink/15 py-4"><dt className="text-ink/45">Material</dt><dd className="col-span-2">{product.material}</dd></div>
        <div className="grid grid-cols-3 border-b border-ink/15 py-4"><dt className="text-ink/45">Measurements</dt><dd className="col-span-2">{product.dimensions}</dd></div>
        <div className="grid grid-cols-3 border-b border-ink/15 py-4"><dt className="text-ink/45">Character</dt><dd className="col-span-2">Handmade variation is part of every piece</dd></div>
      </dl>
      <p className="mt-6 text-xs leading-5 text-ink/50">Worldwide shipping is assessed by destination. Final price, packing and handling are confirmed before an order is accepted.</p>
    </aside>
  </div><section className="page-shell mt-32"><p className="eyebrow text-ink/50">Other vessels</p><h2 className="mb-10 mt-4 font-display text-5xl">Continue the collection</h2><div className="grid grid-cols-2 gap-5 md:grid-cols-3">{related.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}</div></section></main>;
}
