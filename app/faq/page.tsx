import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Ordering, materials, commissions and international delivery information." };

const questions = [
  ["What are the pieces made from?", "Fine wood particles form the tactile foundation of the studio's workable composite. The material is built and compressed into hollow forms, then marked, refined and finished by hand."],
  ["Will every piece look exactly the same?", "No. Subtle differences in surface, line and finish are natural evidence of the hand-led process and are part of each work's character."],
  ["Can I commission a particular colour or scale?", "Yes. Bespoke conversations can begin with a room, approximate dimensions, a colour direction or a desired mood. Feasibility and scope are confirmed by the studio."],
  ["Do you ship internationally?", "Worldwide enquiries are welcome. Packing, carrier options, handling requirements and the final shipping quote are assessed for the individual piece and destination."],
  ["Are duties and taxes included?", "Import duties, taxes and local clearance requirements vary by destination. Responsibility and estimated costs must be confirmed before an order is accepted."],
  ["Can I place an order online?", "Yes. Add available products to the cart and complete checkout. The studio then confirms availability, shipping, final pricing and secure payment instructions. Custom designs are requested separately through the bespoke page."]
];

export default function FAQPage() {
  return <main className="page-shell min-h-screen pb-32 pt-36 md:pt-44"><p className="eyebrow text-ink/50">Before you enquire</p><div className="mt-5 grid gap-12 border-b border-ink/15 pb-16 lg:grid-cols-[1fr_.65fr]"><h1 className="font-display text-7xl leading-[.9] md:text-9xl">Questions,<br /><em className="font-normal text-burgundy">answered.</em></h1><p className="max-w-md self-end leading-7 text-ink/60">Clear information about material, variation, commissions and delivery. Final order-specific details are always confirmed directly.</p></div><div className="ml-auto mt-16 max-w-4xl">{questions.map(([question, answer], index)=><section key={question} className="grid gap-4 border-t border-ink/15 py-8 md:grid-cols-[4rem_1fr]"><span className="text-xs text-burgundy">0{index+1}</span><div><h2 className="font-display text-3xl">{question}</h2><p className="mt-4 max-w-2xl leading-7 text-ink/60">{answer}</p></div></section>)}</div><div className="mt-20 bg-bone p-8 md:p-12"><p className="eyebrow text-ink/45">Still deciding?</p><h2 className="mt-4 font-display text-4xl md:text-5xl">Tell the studio what you have in mind.</h2><Link href="/bespoke" className="mt-8 inline-block bg-ink px-8 py-4 text-xs uppercase tracking-[.18em] text-ivory">Start an enquiry</Link></div></main>;
}
