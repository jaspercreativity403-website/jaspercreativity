import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { collections, products } from "@/lib/data";

export default function Home() {
  return <main>
    <section className="relative min-h-screen overflow-hidden bg-ink text-ivory">
      <Image src="/images/hero.png" alt="Sculptural chair and vessel in a quiet architectural gallery" fill priority sizes="100vw" className="object-cover opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />
      <div className="page-shell relative flex min-h-screen flex-col justify-end pb-10 pt-32 md:pb-14">
        <Reveal><p className="eyebrow mb-5 text-ivory/70">Collectible design · Lagos, Nigeria</p><h1 className="max-w-5xl font-display text-[clamp(4rem,10vw,10rem)] leading-[.78] tracking-[-.045em]">Objects shaped<br /><em className="font-normal">by imagination.</em></h1></Reveal>
        <div className="mt-10 flex items-end justify-between border-t border-ivory/30 pt-5"><p className="max-w-md text-sm leading-6 text-ivory/75">Sculptural vessels, furniture and objects shaped from fine wood particles through an exacting hand-led process.</p><Link href="/shop" className="group flex items-center gap-3 text-xs uppercase tracking-[.18em]">Explore the collection <span className="grid h-10 w-10 place-items-center rounded-full border border-ivory/40 transition group-hover:bg-ivory group-hover:text-ink"><ArrowUpRight size={16}/></span></Link></div>
        <div className="absolute right-8 top-32 hidden text-right text-[10px] uppercase tracking-[.18em] md:block"><p>JCL / 2026</p><p className="mt-2 text-ivory/50">Form · Material · Meaning</p></div>
        <ArrowDown className="absolute bottom-12 left-1/2 hidden animate-bounce md:block" size={18}/>
      </div>
    </section>

    <section className="page-shell py-28 md:py-44">
      <Reveal className="grid gap-10 lg:grid-cols-[.65fr_1.5fr]"><p className="eyebrow pt-3 text-ink/50">Our material language</p><h2 className="font-display text-[clamp(3.2rem,7vw,7.5rem)] leading-[.9] tracking-[-.035em]">Raw particles become <em className="text-clay">forms with presence.</em></h2></Reveal>
      <div className="mt-20 grid gap-8 md:grid-cols-12 md:items-end"><Reveal className="relative aspect-[4/5] overflow-hidden md:col-span-4"><Image src="/images/client-material.jpeg" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" alt="Fine wood particles held in the artisan's hand" /></Reveal><Reveal delay={.12} className="md:col-span-4 md:col-start-6"><p className="text-lg leading-8">We begin with what others overlook: fine wood particles, gathered and reimagined into tactile volumes. Every surface carries the evidence of a hand, a tool and time.</p><Link href="/about" className="link-underline mt-8 inline-block text-xs uppercase tracking-[.18em]">Discover the process</Link></Reveal><p className="font-display text-7xl text-ink/15 md:col-span-2 md:text-9xl">01</p></div>
    </section>

    <section className="bg-bone py-24 md:py-36">
      <div className="page-shell"><div className="mb-14 flex items-end justify-between"><div><p className="eyebrow text-ink/50">Curated worlds</p><h2 className="mt-4 font-display text-5xl md:text-7xl">Collections</h2></div><Link className="link-underline hidden text-xs uppercase tracking-[.18em] md:block" href="/collections">View all collections</Link></div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">{collections.map((c, i) => <Reveal key={c.title} className={i % 2 ? "md:mt-24" : ""}><Link href={c.href} className="group block"><div className={`relative overflow-hidden ${i === 0 || i === 3 ? "aspect-[4/5]" : "aspect-[5/4]"}`}><Image src={c.image} alt={c.title} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.025]" /></div><div className="mt-5 flex items-start justify-between"><div><p className="eyebrow text-ink/45">{c.eyebrow}</p><h3 className="mt-2 font-display text-3xl md:text-4xl">{c.title}</h3></div><ArrowUpRight className="mt-2"/></div></Link></Reveal>)}</div>
      </div>
    </section>

    <section className="page-shell py-28 md:py-40"><div className="mb-16 grid gap-5 md:grid-cols-2 md:items-end"><div><p className="eyebrow text-ink/50">Studio selection</p><h2 className="mt-4 font-display text-5xl md:text-7xl">Pieces to live with</h2></div><p className="max-w-sm text-sm leading-6 text-ink/65 md:justify-self-end">Each edition is shaped in small numbers. Variations in grain and surface are part of the object’s character.</p></div><div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-4 md:gap-x-6">{products.slice(0,8).map((p,i)=><ProductCard product={p} index={i} key={p.slug}/>)}</div></section>

    <section className="relative min-h-[85vh] overflow-hidden text-ivory"><Image src="/images/client-process.jpeg" alt="Artisan shaping the curve of a vessel by hand" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-ink/50"/><div className="page-shell relative flex min-h-[85vh] flex-col justify-between py-14"><p className="eyebrow">The making / 02</p><Reveal className="max-w-4xl"><h2 className="font-display text-6xl leading-[.9] md:text-9xl">From material<br /><em>to meaning.</em></h2><p className="mt-8 max-w-lg text-sm leading-7 text-ivory/80">The studio’s process moves between intuition and precision: building volume, drawing the line, refining the curve and preserving the texture that makes each piece singular.</p><Link className="mt-8 inline-block border-b border-ivory/60 pb-2 text-xs uppercase tracking-[.18em]" href="/about">Inside the studio</Link></Reveal></div></section>

    <section className="grid bg-clay text-ivory lg:grid-cols-2"><div className="relative min-h-[65vh]"><Image src="/images/table.png" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" alt="Moro sculptural low table in a gallery" /></div><div className="flex flex-col justify-center px-6 py-20 md:px-16 lg:px-20"><p className="eyebrow text-ivory/65">The defining piece</p><h2 className="mt-5 font-display text-6xl leading-[.9] md:text-8xl">Moro<br />Low Table</h2><p className="mt-8 max-w-md leading-7 text-ivory/75">A grounded landscape of flowing edges and tactile grain. Designed to anchor a room without asking for attention.</p><div className="mt-10 flex gap-10 text-xs uppercase tracking-[.15em]"><span>Fine wood composite</span><span>Made to order</span></div><Link href="/product/moro-table" className="mt-12 w-fit bg-ivory px-8 py-4 text-xs uppercase tracking-[.18em] text-ink">View the piece</Link></div></section>

    <section className="page-shell py-28 md:py-44"><div className="grid gap-12 lg:grid-cols-[1.4fr_.6fr]"><Reveal><p className="eyebrow text-ink/50">Bespoke / 03</p><h2 className="mt-5 font-display text-6xl leading-[.9] md:text-9xl">A singular piece,<br /><em className="text-clay">made around you.</em></h2></Reveal><div className="flex flex-col justify-end"><p className="leading-7 text-ink/65">For architects, interior designers, collectors and homes seeking an object with its own sense of place. Begin with a scale, a mood, or simply a conversation.</p><Link href="/bespoke" className="mt-8 w-fit border-b border-ink pb-2 text-xs uppercase tracking-[.18em]">Start a commission</Link></div></div></section>

    <section className="border-t border-ink/15"><div className="page-shell grid gap-12 py-20 md:grid-cols-3"><div><p className="eyebrow text-ink/50">International delivery</p><h2 className="mt-4 font-display text-4xl">Made in Lagos.<br />Placed worldwide.</h2></div><p className="text-sm leading-7 text-ink/65">Worldwide enquiries are welcome. Shipping feasibility, carrier options and handling requirements are confirmed individually for each piece and destination.</p><p className="text-sm leading-7 text-ink/65">Import duties, taxes and local requirements vary by destination and are discussed before an order is confirmed. No unverified transit times are promised.</p></div></section>
  </main>;
}
