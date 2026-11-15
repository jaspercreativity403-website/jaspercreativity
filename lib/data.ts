import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "gold-crown-vessel",
    name: "Gold Crown Vessel",
    category: "Vessels",
    price: 680,
    image: "/products/adunni-gold.png",
    imageAlt: "Gold and black handcrafted sculptural vase with a flared crown and geometric relief",
    material: "Hand-shaped composite, mineral colour and gold finish",
    dimensions: "Made in studio · dimensions confirmed on enquiry",
    description: "A luminous statement vessel built in stepped bands, with a hand-drawn geometric relief and a softly irregular crown.",
    featured: true
  },
  {
    slug: "terra-leaf-vessel",
    name: "Terra Leaf Vessel",
    category: "Vessels",
    price: 520,
    image: "/products/terra-leaf.png",
    imageAlt: "Warm brown handcrafted pedestal vase with a black rim and painted leaf band",
    material: "Hand-shaped composite, earth pigment and painted detail",
    dimensions: "Made in studio · dimensions confirmed on enquiry",
    description: "A generous pedestal form in a warm earth finish, encircled by a quiet hand-painted botanical line.",
    featured: true
  },
  {
    slug: "silver-line-vessel",
    name: "Silver Line Vessel",
    category: "Vessels",
    price: 590,
    image: "/products/ayo-silver.png",
    imageAlt: "Cream and silver handcrafted sculptural vase with charcoal geometric lines",
    material: "Hand-shaped composite, mineral colour and silver finish",
    dimensions: "Made in studio · dimensions confirmed on enquiry",
    description: "A tall, architectural silhouette animated by silver planes and freehand charcoal lines that follow the vessel's volume.",
    featured: true
  },
  {
    slug: "burgundy-crown-vessel",
    name: "Burgundy Crown Vessel",
    category: "Vessels",
    price: 640,
    image: "/products/oba-burgundy.png",
    detailImage: "/products/burgundy-front.png",
    imageAlt: "Burgundy, gold and black handcrafted vase with a geometric relief band",
    material: "Hand-shaped composite, burgundy colour and gold finish",
    dimensions: "Made in studio · dimensions confirmed on enquiry",
    description: "A grounded burgundy vessel with a burnished gold neck and an expressive geometric band shaped by hand.",
    featured: true
  },
  {
    slug: "africa-unity-sculpture",
    name: "Africa Unity Sculpture",
    category: "Sculptures",
    price: 760,
    image: "/products/africa-unity.png",
    imageAlt: "Copper and black handcrafted African unity sculpture with a globe and ring of figures",
    material: "Hand-shaped composite, copper colour and charcoal finish",
    dimensions: "Made in studio · dimensions confirmed on enquiry",
    description: "A symbolic sculptural work pairing the African continent with a circle of figures, raised on a hand-shaped pedestal.",
    featured: true
  }
];

export const collections = products.map((product, index) => ({
  title: product.name,
  eyebrow: ["Gilded geometry", "Botanical line", "Silver study", "Burgundy rhythm", "Collective form"][index],
  image: product.image,
  href: `/product/${product.slug}`
}));

export const rates = { USD: 1, EUR: 0.92, GBP: 0.78, NGN: 1600 } as const;
