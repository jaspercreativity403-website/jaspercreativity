import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return <main className="pb-32 pt-36 md:pt-44">
    <section className="page-shell">
      <p className="eyebrow text-ink/50">Jasper Creativity Limited · Lagos</p>
      <h1 className="mt-5 max-w-6xl font-display text-7xl leading-[.88] md:text-[9rem]">Vessels shaped with<br /><em className="font-normal text-burgundy">hands and instinct.</em></h1>
      <div className="mt-20 grid gap-8 md:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden md:col-span-5"><Image src="/process/wood-particles.png" alt="Fine wood particles held in the maker's hand" fill className="object-cover" sizes="40vw" /></div>
        <div className="md:col-span-5 md:col-start-8 md:pt-24">
          <p className="font-display text-3xl leading-snug">In Jasper Creativity Limited we have come out with a new innovation entirely. All our products are made of wood abstracts otherwise known as (jasfirbs) not easily broken, unlike ceramics, pop, clay, glass and their likes. Aside from flower vases, with the same material, we produce Replicas of Trophies 🏆 and Miniature 🏘️ Houses of all kinds.</p>
          <p className="mt-5 leading-7 text-ink/65">Fine wood particles form the tactile foundation of the material. It is built and compressed into hollow forms, then marked, refined and finished by hand—leaving the character of its transformation visible.</p>
          <dl className="mt-10 border-t border-ink/15 text-sm"><div className="grid grid-cols-3 border-b border-ink/15 py-4"><dt className="text-ink/45">Material</dt><dd className="col-span-2">Jasfirbs wood abstracts</dd></div><div className="grid grid-cols-3 border-b border-ink/15 py-4"><dt className="text-ink/45">Qualities</dt><dd className="col-span-2">Strong, resilient and hand-shaped</dd></div><div className="grid grid-cols-3 border-b border-ink/15 py-4"><dt className="text-ink/45">Objects</dt><dd className="col-span-2">Flower vases, trophy replicas and miniature houses</dd></div></dl>
        </div>
      </div>
    </section>

    <section className="mt-32 overflow-hidden bg-[#d8c2a5]">
      <div className="page-shell grid lg:min-h-[52rem] lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative min-h-[34rem] overflow-hidden lg:min-h-full">
          <Image
            src="/images/ceo-portrait-red-tie.png"
            alt="Chief Executive Officer of Jasper Creativity Limited"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-6 pb-7 pt-28 text-ivory md:px-10">
            <p className="eyebrow text-ivory/65">Chief Executive Officer</p>
            <p className="mt-2 font-display text-3xl">Jasper Creativity Limited</p>
          </div>
        </div>

        <div className="flex items-center py-20 lg:px-20 lg:py-28 xl:px-28">
          <div>
            <p className="eyebrow flex items-center gap-3 text-ink/50"><span className="h-px w-10 bg-ink/35" /> Leadership</p>
            <h2 className="mt-6 max-w-3xl font-display text-6xl leading-[.9] md:text-8xl">The vision behind<br /><em className="font-normal text-burgundy">the innovation.</em></h2>
            <p className="mt-9 max-w-xl text-lg leading-8 text-ink/70">At the helm of Jasper Creativity Limited is a commitment to transform fine wood particles into resilient, expressive objects. The company&rsquo;s leadership continues to guide the development of Jasfirbs and its application across flower vases, trophy replicas and miniature houses.</p>
            <div className="mt-12 grid max-w-xl gap-6 border-t border-ink/20 pt-6 sm:grid-cols-2">
              <div><p className="eyebrow text-ink/40">Role</p><p className="mt-2 text-sm">Chief Executive Officer</p></div>
              <div><p className="eyebrow text-ink/40">Based in</p><p className="mt-2 text-sm">Lagos, Nigeria</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="mt-32 bg-ink py-28 text-ivory">
      <div className="page-shell">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="relative aspect-[4/5]"><Image src="/process/raw-form.png" fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover" alt="Raw compressed wood-particle form during construction" /></div>
            <div className="relative aspect-[4/5] sm:mt-20"><Image src="/process/marked-form.png" fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover" alt="Unfinished vessel with guide lines for refinement" /></div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="eyebrow text-ivory/50">The hand-led process</p>
            <h2 className="mt-5 font-display text-6xl md:text-8xl">Built slowly.<br />Finished boldly.</h2>
            <div className="mt-12 space-y-8">{[["01","Prepare","Fine wood particles are prepared as the tactile material foundation."],["02","Build","The body is built and compressed around a hollow centre."],["03","Map","Guide lines are drawn onto the stable form to direct proportion and relief."],["04","Finish","Colour, metallic accents and surface details are developed by hand."]].map(x=><div className="grid grid-cols-[3rem_1fr] border-t border-ivory/20 pt-5" key={x[0]}><span className="text-xs text-ivory/40">{x[0]}</span><div><h3 className="font-display text-2xl">{x[1]}</h3><p className="mt-2 text-sm leading-6 text-ivory/60">{x[2]}</p></div></div>)}</div>
          </div>
        </div>
      </div>
    </section>

    <section className="page-shell py-32 text-center"><p className="eyebrow text-ink/50">Continue the conversation</p><h2 className="mx-auto mt-5 max-w-4xl font-display text-6xl leading-[.95] md:text-8xl">A new piece can begin with your space.</h2><Link href="/bespoke" className="mt-10 inline-block bg-burgundy px-8 py-4 text-xs uppercase tracking-[.18em] text-ivory">Discuss a commission</Link></section>
  </main>;
}
