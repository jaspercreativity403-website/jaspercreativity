import type { Product } from "./types";

export const products: Product[] = [
  { slug: "oru-vessel", name: "Oru Vessel 01", category: "Vessels", price: 620, image: "/images/client-vessels.jpeg", imageAlt: "Hand-finished two-tone sculptural vessel from the Jasper Creativity studio", material: "Fine wood composite, natural mineral pigment", dimensions: "H 46 × W 24 cm", description: "A poised, asymmetric vessel shaped by hand in slow, considered passes.", featured: true },
  { slug: "ile-lounge-chair", name: "Ilé Lounge Chair", category: "Furniture", price: 2850, image: "/images/hero.png", imageAlt: "Tobacco brown sculptural lounge chair in a warm gallery", material: "Fine wood composite, waxed finish", dimensions: "H 72 × W 78 × D 80 cm", description: "An enveloping lounge chair balancing generous volume with a grounded silhouette.", featured: true },
  { slug: "moro-table", name: "Moro Low Table", category: "Furniture", price: 3400, image: "/images/table.png", imageAlt: "Low dark wood sculptural table with flowing base", material: "Hand-cast wood composite, oil finish", dimensions: "H 34 × W 132 × D 72 cm", description: "A monumental low table whose carved base reads differently from every angle.", featured: true },
  { slug: "iya-vessel", name: "Ìyá Vessel", category: "Vessels", price: 780, image: "/images/client-form.jpeg", imageAlt: "Sculptural vessel form in progress with hand-drawn guide lines", material: "Fine wood composite, clay pigment", dimensions: "H 52 × W 28 cm", description: "A tall vessel with a softly folded profile and subtly irregular lip." },
  { slug: "tide-object", name: "Tide Object", category: "Objects", price: 410, image: "/images/table.png", imageAlt: "Tactile dark sculptural decorative object", material: "Wood composite, natural charcoal", dimensions: "H 18 × W 42 × D 14 cm", description: "A quiet tabletop sculpture tracing the rhythm of a receding tide." },
  { slug: "onile-stool", name: "Onílẹ̀ Stool", category: "Furniture", price: 980, image: "/images/hero.png", imageAlt: "Compact sculptural stool in a minimal interior", material: "Fine wood composite, hand-burnished", dimensions: "H 44 × W 42 × D 40 cm", description: "A compact, weighty seat designed to work equally as an occasional table." },
  { slug: "arc-bowl", name: "Arc Bowl", category: "Objects", price: 360, image: "/images/vessels.png", imageAlt: "Wide sculptural bowl in muted bronze tone", material: "Wood composite, mineral wash", dimensions: "H 15 × W 38 cm", description: "A broad, shallow form that catches both light and shadow." },
  { slug: "koro-side-table", name: "Koro Side Table", category: "Furniture", price: 1250, image: "/images/table.png", imageAlt: "Dark sculptural side table in an ivory gallery", material: "Fine wood composite, plant oil finish", dimensions: "H 52 × W 45 × D 42 cm", description: "A side table with a softened geometry and tactile, granular surface." }
];

export const collections = [
  { title: "Sculptural Vessels", eyebrow: "Studies in silhouette", image: "/images/vessels.png", href: "/shop?category=Vessels" },
  { title: "Furniture", eyebrow: "Objects with presence", image: "/images/hero.png", href: "/shop?category=Furniture" },
  { title: "Decorative Objects", eyebrow: "Small forms, lasting rhythm", image: "/images/table.png", href: "/shop?category=Objects" },
  { title: "Bespoke Creations", eyebrow: "Made around your space", image: "/images/workshop.png", href: "/bespoke" }
];

export const rates = { USD: 1, EUR: 0.92, GBP: 0.78, NGN: 1600 } as const;
