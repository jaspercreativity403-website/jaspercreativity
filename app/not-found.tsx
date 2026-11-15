import Link from "next/link";

export default function NotFound() {
  return <main className="page-shell grid min-h-screen place-items-center pb-24 pt-36 text-center">
    <div><p className="eyebrow text-burgundy">404 · Form not found</p><h1 className="mt-6 font-display text-7xl leading-[.9] md:text-9xl">This piece has<br />moved elsewhere.</h1><p className="mx-auto mt-8 max-w-md leading-7 text-ink/60">The page may have changed, but the studio collection is still here to explore.</p><div className="mt-10 flex flex-wrap justify-center gap-4"><Link href="/shop" className="bg-ink px-8 py-4 text-xs uppercase tracking-[.18em] text-ivory">View the collection</Link><Link href="/" className="border border-ink/25 px-8 py-4 text-xs uppercase tracking-[.18em]">Return home</Link></div></div>
  </main>;
}
