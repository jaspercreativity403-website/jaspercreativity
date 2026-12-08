import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { ProductArtwork } from "@/components/product-artwork";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();
  const hero = products[0];

  return <main>
    <section className="hero-canvas relative min-h-[100svh] overflow-hidden bg-[#e8dfd0] pt-28 text-ink">
      <div className="page-shell relative grid min-h-[calc(100svh-7rem)] items-center gap-8 pb-10 lg:grid-cols-[1.05fr_.95fr] lg:pb-0">
        <div className="relative z-10 pt-10 lg:pt-0">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink/55"><span className="h-px w-10 bg-ink/40" /> Handcrafted in Lagos · Presented worldwide</p>
            <h1 className="mt-7 max-w-4xl font-display text-[clamp(4.2rem,9.2vw,9.4rem)] leading-[.78] tracking-[-.055em]">
              Vessels with<br /><em className="font-normal text-burgundy">a living pulse.</em>
            </h1>
            <p className="mt-9 max-w-md text-sm leading-7 text-ink/65 md:text-base">Flower vases shaped by hand from Jasfirbs—our resilient wood-abstract innovation—alongside trophy replicas and miniature houses.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/shop" className="group inline-flex items-center gap-7 bg-ink px-7 py-4 text-[11px] uppercase tracking-[.18em] text-ivory">Explore the vessels <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link>
              <Link href="/about" className="link-underline text-[11px] uppercase tracking-[.18em]">Meet the studio</Link>
            </div>
          </Reveal>
        </div>

        <div className="relative min-h-[32rem] self-stretch lg:min-h-[calc(100svh-7rem)]">
          <div className="absolute inset-x-[4%] bottom-[5%] top-[3%] rounded-t-[48%] bg-[#d2bda0] lg:inset-x-[8%]" />
          <span className="absolute right-0 top-[12%] font-display text-[9rem] leading-none text-ink/[.06] lg:text-[15rem]">01</span>
          <ProductArtwork product={hero} priority sizes="(max-width: 1024px) 100vw, 50vw" imageClassName="object-contain object-center p-5 drop-shadow-[0_35px_28px_rgba(45,31,22,.22)] lg:p-10" />
          <div className="absolute bottom-[8%] left-0 border-l border-ink/35 pl-4 text-[10px] uppercase leading-5 tracking-[.16em] text-ink/55"><p>Jr. Jas</p><p>16 × 9½ inches</p></div>
        </div>

        <Link href="#collection" aria-label="Scroll to the collection" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[.18em] text-ink/50 lg:flex">Discover <ArrowDownRight size={15} /></Link>
      </div>
    </section>

    <section className="overflow-hidden border-y border-ink/10 bg-ivory py-5" aria-label="Studio values">
      <div className="marquee-line flex min-w-max gap-10 font-display text-2xl italic text-ink/55">
        {["Hand-shaped", "One-of-a-kind character", "Lagos-made", "Worldwide enquiries", "Small editions", "Hand-finished", "One-of-a-kind character", "Lagos-made"].map((item, index) => <span className="flex items-center gap-10" key={`${item}-${index}`}>{item}<i className="h-1.5 w-1.5 rounded-full bg-burgundy" /></span>)}
      </div>
    </section>

    <section className="bg-ink py-20 text-ivory md:py-28" aria-labelledby="campaign-film-title">
      <div className="page-shell">
        <Reveal className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow text-ivory/45">Jasper Creativity film</p>
            <h2 id="campaign-film-title" className="mt-5 max-w-4xl font-display text-5xl leading-[.92] md:text-7xl">See the craft<br /><em className="font-normal text-[#d4a873]">in motion.</em></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-ivory/60 md:pb-2">A closer look at the ideas, material and character behind Jasper Creativity Limited.</p>
        </Reveal>

        <Reveal className="relative overflow-hidden border border-ivory/15 bg-black shadow-[0_30px_80px_rgba(0,0,0,.28)]">
          <video
            className="max-h-[82svh] w-full bg-black object-contain"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="Jasper Creativity Limited promotional film"
          >
            <source src="/videos/jasper-creativity-ad.mp4" type="video/mp4" />
            Your browser does not support embedded video. You can <a href="/videos/jasper-creativity-ad.mp4">download the promotional film</a> instead.
          </video>
        </Reveal>
      </div>
    </section>

    <section className="page-shell py-28 md:py-44">
      <Reveal className="grid gap-8 lg:grid-cols-[.55fr_1.45fr]">
        <p className="eyebrow pt-3 text-ink/45">The studio language / 01</p>
        <h2 className="max-w-6xl font-display text-[clamp(3.4rem,7vw,7.6rem)] leading-[.9] tracking-[-.04em]">Not decoration alone. <em className="font-normal text-burgundy">A presence in the room.</em></h2>
      </Reveal>
      <div className="mt-20 grid gap-10 border-t border-ink/15 pt-8 md:grid-cols-3">
        {[["01","Shape","Bold silhouettes are developed slowly, with the hand allowed to remain visible."],["02","Surface","Colour, relief and fine texture give every vessel its own visual rhythm."],["03","Character","Subtle variation is celebrated as evidence that each piece was individually made."]].map((item, index) => <Reveal key={item[0]} delay={index * .08}><p className="text-xs text-burgundy">{item[0]}</p><h3 className="mt-8 font-display text-3xl">{item[1]}</h3><p className="mt-4 max-w-sm text-sm leading-7 text-ink/60">{item[2]}</p></Reveal>)}
      </div>
    </section>

    <section id="process" className="overflow-hidden bg-[#4b3329] py-24 text-ivory md:py-36">
      <div className="page-shell">
        <Reveal className="grid gap-10 lg:grid-cols-[.6fr_1.4fr]">
          <div><p className="eyebrow text-ivory/45">Material & making / 02</p><p className="mt-7 max-w-sm text-sm leading-7 text-ivory/65">A close look at the material and the patient hand-led work behind every finished surface.</p></div>
          <h2 className="max-w-5xl font-display text-[clamp(3.8rem,7vw,7.5rem)] leading-[.88] tracking-[-.04em]">It begins with<br /><em className="font-normal text-[#d4a873]">fine wood particles.</em></h2>
        </Reveal>

        <div className="mt-20 grid gap-5 lg:grid-cols-12">
          <Reveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Image src="/process/wood-particles.png" alt="Fine wood particles held in the maker's hand" fill sizes="(max-width:1024px) 100vw, 42vw" className="object-cover" />
            <span className="absolute bottom-5 left-5 bg-ink/75 px-4 py-2 text-[10px] uppercase tracking-[.16em] backdrop-blur">01 · The material</span>
          </Reveal>
          <div className="grid gap-5 lg:col-span-7">
            <Reveal delay={.08} className="relative min-h-[22rem] overflow-hidden md:min-h-[28rem]">
              <Image src="/process/raw-form.png" alt="A hollow vessel body built from compressed fine wood particles" fill sizes="(max-width:1024px) 100vw, 58vw" className="object-cover" />
              <span className="absolute bottom-5 left-5 bg-ink/75 px-4 py-2 text-[10px] uppercase tracking-[.16em] backdrop-blur">02 · Building volume</span>
            </Reveal>
            <Reveal delay={.12} className="grid gap-6 border-t border-ivory/20 pt-6 md:grid-cols-2">
              <p className="font-display text-3xl leading-tight">Particles are prepared into a workable composite, then built and compressed into a hollow body.</p>
              <p className="text-sm leading-7 text-ivory/60">The form develops gradually. Once stable, guide lines are drawn directly onto the surface so proportion, bands and relief can be refined by hand.</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-ivory/5 md:aspect-[5/4]">
            <Image src="/process/marked-form.png" alt="Unfinished vessel with hand-drawn guide lines before surface refinement" fill sizes="(max-width:1024px) 100vw, 58vw" className="object-cover" />
          </Reveal>
          <Reveal className="lg:pl-10">
            <p className="eyebrow text-ivory/45">From structure to surface</p>
            <h3 className="mt-6 font-display text-5xl leading-[.95] md:text-7xl">Marked, refined<br />and finished.</h3>
            <p className="mt-8 max-w-lg leading-7 text-ivory/65">The drawn lines become a working map. The maker develops the contours, applies colour and metallic finishes, then refines the tactile surface without removing the evidence of the hand.</p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-ivory/20 pt-6 text-[10px] uppercase leading-5 tracking-[.15em] text-ivory/55"><p>Fine wood particles<br />Tactile foundation</p><p>Hand-applied colour<br />Individual finish</p></div>
            <Link href="/about" className="mt-10 inline-flex items-center gap-6 border-b border-ivory/40 pb-3 text-[11px] uppercase tracking-[.18em]">Read the studio story <ArrowRight size={15} /></Link>
          </Reveal>
        </div>

        <div className="mt-24 border-t border-ivory/20 pt-12 md:mt-32 md:pt-16">
          <Reveal className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
            <div>
              <p className="eyebrow text-ivory/45">Hand finishing / 03</p>
              <h3 className="mt-6 font-display text-5xl leading-[.92] md:text-7xl">Sanded slowly.<br /><em className="font-normal text-[#d4a873]">Refined by touch.</em></h3>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-ivory/65 lg:justify-self-end">Once the vessel has taken shape, the rim and contours are sanded by hand. Each pass smooths the raw wood surface, corrects the profile and prepares the piece for its final colour and decorative finish.</p>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
            <Reveal className="relative aspect-[4/5] overflow-hidden bg-ivory/5 sm:aspect-[5/4] lg:col-span-7 lg:aspect-[4/3]">
              <Image src="/process/sanding-rim-01.jpg" alt="Maker hand-sanding the rim of a raw wood-composite vase" fill sizes="(max-width:1024px) 100vw, 58vw" className="object-cover" />
              <span className="absolute bottom-4 left-4 bg-ink/75 px-4 py-2 text-[10px] uppercase tracking-[.16em] backdrop-blur">01 · Shape the rim</span>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:gap-5">
              {[
                ["/process/sanding-rim-02.jpg", "Close view of the vase rim being smoothed with sandpaper", "02 · Smooth"],
                ["/process/sanding-rim-03.jpg", "The maker refining the inside and outside edge of the vase", "03 · Refine"],
                ["/process/sanding-rim-04.jpg", "Hand-finishing the curved profile of the raw vase", "04 · Check"],
                ["/process/sanded-form.jpg", "Raw vase form after its first hand-sanding stage", "05 · Ready"],
              ].map(([src, alt, label], index) => (
                <Reveal key={src} delay={index * .05} className="relative aspect-[4/5] overflow-hidden bg-ivory/5">
                  <Image src={src} alt={alt} fill sizes="(max-width:1024px) 50vw, 21vw" className="object-cover" />
                  <span className="absolute bottom-3 left-3 bg-ink/75 px-3 py-2 text-[9px] uppercase tracking-[.14em] backdrop-blur">{label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="collection" className="bg-ink py-24 text-ivory md:py-36">
      <div className="page-shell">
        <div className="mb-16 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div><p className="eyebrow text-ivory/45">The collection / 03</p><h2 className="mt-5 font-display text-6xl md:text-8xl">Meet the works</h2></div>
          <Link href="/shop" className="group flex items-center gap-4 text-[11px] uppercase tracking-[.18em]">View all pieces <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6 lg:grid-cols-5">{products.map((product, index) => <ProductCard product={product} index={index} key={product.slug} dark />)}</div>
      </div>
    </section>

    <section className="overflow-hidden bg-[#d8c2a5] py-24 md:py-0">
      <div className="page-shell grid items-center gap-10 md:min-h-[90vh] md:grid-cols-2">
        <div className="relative min-h-[34rem] md:h-[90vh]">
          <span className="absolute left-0 top-14 font-display text-[10rem] text-ink/[.06] md:text-[14rem]">02</span>
          <ProductArtwork product={products[2]} sizes="(max-width:768px) 100vw, 50vw" imageClassName="object-contain p-8 drop-shadow-[0_35px_30px_rgba(45,31,22,.18)] md:p-16" />
        </div>
        <Reveal className="pb-10 md:pb-0 md:pl-12">
          <p className="eyebrow text-ink/50">Made to be noticed</p>
          <h2 className="mt-6 font-display text-6xl leading-[.9] md:text-8xl">Every angle<br />has a story.</h2>
          <p className="mt-8 max-w-md leading-7 text-ink/65">These are statement pieces for considered interiors—equally at home in a private residence, hospitality space or curated collection.</p>
          <Link href={`/product/${products[2].slug}`} className="mt-9 inline-flex items-center gap-6 border-b border-ink/40 pb-3 text-[11px] uppercase tracking-[.18em]">View {products[2].name} <ArrowRight size={15} /></Link>
        </Reveal>
      </div>
    </section>

    <section className="page-shell py-28 md:py-44">
      <div className="grid gap-16 lg:grid-cols-[1.25fr_.75fr]">
        <Reveal><p className="eyebrow text-ink/45">Commission / 05</p><h2 className="mt-5 max-w-5xl font-display text-6xl leading-[.9] md:text-9xl">Your room.<br /><em className="font-normal text-burgundy">Your piece.</em></h2></Reveal>
        <div className="flex flex-col justify-end"><p className="leading-7 text-ink/65">For collectors, designers and projects seeking a particular scale or colour direction, the conversation can begin with a space, a palette or a feeling.</p><Link href="/bespoke" className="mt-8 inline-flex w-fit items-center gap-5 bg-burgundy px-7 py-4 text-[11px] uppercase tracking-[.18em] text-ivory">Begin a commission <ArrowUpRight size={15} /></Link></div>
      </div>
    </section>

    <section className="border-t border-ink/15 bg-bone"><div className="page-shell grid gap-10 py-16 md:grid-cols-3 md:py-20"><div><p className="eyebrow text-ink/45">From Lagos outward</p><h2 className="mt-4 font-display text-4xl">Made locally.<br />Considered globally.</h2></div><p className="text-sm leading-7 text-ink/60">Worldwide enquiries are welcome. Packing, carrier options and handling requirements are assessed for each piece and destination.</p><p className="text-sm leading-7 text-ink/60">Import duties, taxes and local requirements vary by destination and are confirmed before an order is accepted.</p></div></section>
  </main>;
}
