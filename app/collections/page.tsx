import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/data";

const backgrounds = ["bg-[#d8c2a5]", "bg-[#c7ad98]", "bg-[#dedbd2]", "bg-[#c9a9a4]", "bg-[#c39a73]", "bg-[#c8c5bd]", "bg-[#c7aa92]", "bg-[#b88d69]"];

export default function CollectionsPage() {
  return <main className="pb-32 pt-36 md:pt-44">
    <div className="page-shell">
      <p className="eyebrow text-ink/50">The named collection</p>
      <h1 className="mt-4 max-w-5xl font-display text-7xl leading-[.88] md:text-9xl">One studio language.<br /><em className="font-normal text-burgundy">Distinct living forms.</em></h1>
      <p className="ml-auto mt-10 max-w-lg leading-7 text-ink/60">Each work begins with a strong silhouette, then develops through colour, hand-drawn line and tactile relief. No two surfaces resolve in exactly the same way.</p>
      <div className="mt-24 grid gap-x-8 gap-y-24 md:grid-cols-2">
        {collections.map((collection,i)=><Link key={collection.title} href={collection.href} className={`group ${i%2 ? "md:mt-32" : ""}`}>
          <div className={`relative aspect-[4/5] overflow-hidden ${backgrounds[i]}`}>
            <span className="absolute left-6 top-4 font-display text-[8rem] text-ink/[.06]">0{i+1}</span>
            <Image src={collection.image} fill sizes="(max-width:768px) 100vw, 50vw" alt={collection.title} className="object-contain p-10 drop-shadow-[0_30px_24px_rgba(35,23,16,.2)] transition duration-700 group-hover:scale-[1.03] md:p-16" />
          </div>
          <div className="mt-5 flex justify-between"><div><p className="eyebrow text-ink/45">0{i+1} · {collection.eyebrow}</p><h2 className="mt-3 font-display text-4xl md:text-5xl">{collection.title}</h2></div><ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></div>
        </Link>)}
      </div>
    </div>
  </main>;
}
