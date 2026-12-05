import Image from "next/image";
import Link from "next/link";

const explore = [["Collection","/shop"],["Process","/#process"],["Our Story","/about"],["Bespoke","/bespoke"]];
const help = [["Ordering","/ordering"],["Questions","/faq"],["Cart","/cart"],["Customer sign in","/account/login"],["Create account","/account/signup"],["Admin portal","/admin/login"]];

export function Footer() {
  return <footer className="bg-ink px-5 pb-8 pt-20 text-ivory md:px-10 md:pt-28">
    <div className="mx-auto max-w-[1600px]">
      <div className="grid gap-14 border-b border-ivory/15 pb-16 lg:grid-cols-[1.35fr_1fr]">
        <div><p className="eyebrow text-ivory/55">Private notes from the studio</p><h2 className="mt-5 max-w-2xl font-display text-5xl leading-[.95] md:text-7xl">Material, process<br />and new work.</h2><form className="mt-10 flex max-w-xl border-b border-ivory/40 pb-3"><input aria-label="Email address" type="email" required placeholder="Your email address" className="w-full bg-transparent text-sm outline-none placeholder:text-ivory/40" /><button className="text-xs uppercase tracking-[.16em]">Subscribe</button></form><p className="mt-3 text-[10px] uppercase tracking-[.12em] text-ivory/35">Subscription delivery activates with the studio's email account.</p></div>
        <div className="grid grid-cols-3 gap-7 text-sm">
          <div><p className="mb-5 text-[10px] uppercase tracking-[.2em] text-ivory/50">Explore</p>{explore.map(x=><Link className="mb-3 block" href={x[1]} key={x[0]}>{x[0]}</Link>)}</div>
          <div><p className="mb-5 text-[10px] uppercase tracking-[.2em] text-ivory/50">Help</p>{help.map(x=><Link className="mb-3 block" href={x[1]} key={x[0]}>{x[0]}</Link>)}</div>
          <div><p className="mb-5 text-[10px] uppercase tracking-[.2em] text-ivory/50">Visit</p><p className="leading-7 text-ivory/75">Lagos, Nigeria<br />Studio visits by appointment</p></div>
        </div>
      </div>
      <div className="flex flex-col items-start justify-between gap-8 pt-8 md:flex-row md:items-end"><Image src="/logo.png" width={240} height={140} alt="Jasper Creativity Limited" className="h-20 w-auto object-contain brightness-0 invert" /><div className="text-right text-[10px] uppercase leading-6 tracking-[.14em] text-ivory/45"><p>Worldwide enquiries welcome</p><p>Currency conversions are illustrative</p><p>© {new Date().getFullYear()} Jasper Creativity Limited</p></div></div>
    </div>
  </footer>;
}
