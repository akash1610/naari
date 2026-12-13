export type Product = {
  slug: string;
  name: string;
  category: "Necklaces" | "Earrings" | "Rings" | "Bracelets";
  price: number;
  image: string;
  tagline: string;
  description: string;
  details: string[];
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "aabha-kundan-choker",
    name: "Aabha Kundan Choker",
    category: "Necklaces",
    price: 24500,
    image: "/images/choker.jpg",
    tagline: "Hand-set kundan with freshwater pearls",
    description:
      "A soft gold choker set with tiny pearl clusters, finished by hand in our Jaipur workshop. Aabha sits close to the collarbone and pairs well with both a silk sari and a plain white shirt.",
    details: [
      "22k gold-plated brass, freshwater pearls",
      "Adjustable length 38–42 cm",
      "Handmade in Jaipur",
      "Comes in a Naari keepsake box",
    ],
    badge: "Signature",
  },
  {
    slug: "noor-layered-necklace",
    name: "Noor Layered Necklace",
    category: "Necklaces",
    price: 9800,
    image: "/images/necklace.jpg",
    tagline: "Three fine chains, one small pendant",
    description:
      "Three light chains fall at different lengths, with a single brushed-gold pendant at the centre. Noor is made for everyday wear and never feels heavy.",
    details: [
      "18k gold vermeil on sterling silver",
      "Layers at 40, 45 and 50 cm",
      "Lobster clasp with extender",
      "Hypoallergenic, nickel free",
    ],
  },
  {
    slug: "sona-jhumka",
    name: "Sona Jhumka",
    category: "Earrings",
    price: 8900,
    image: "/images/jhumka.jpg",
    tagline: "Classic dome, pearl finish",
    description:
      "The jhumka you will keep reaching for. A fine gold dome holds a single pearl at its base and moves gently when you walk.",
    details: [
      "22k gold-plated brass",
      "Push-back closure",
      "Drop length 3.2 cm, weight 9 g per pair",
      "Handmade in Jaipur",
    ],
    badge: "Bestseller",
  },
  {
    slug: "riya-gold-hoops",
    name: "Riya Gold Hoops",
    category: "Earrings",
    price: 4200,
    image: "/images/hoops.jpg",
    tagline: "Thin, light, everyday hoops",
    description:
      "A slim hoop with a bright polish. Light enough to sleep in, polished enough for dinner. This is the pair that stays on.",
    details: [
      "18k gold vermeil on sterling silver",
      "Diameter 2.4 cm",
      "Hinge closure",
      "Hypoallergenic, nickel free",
    ],
  },
  {
    slug: "meera-pearl-drops",
    name: "Meera Pearl Drops",
    category: "Earrings",
    price: 6400,
    image: "/images/pearl-drops.jpg",
    tagline: "One pearl, one clean line",
    description:
      "A single fresh-water pearl hangs from a fine gold bar. Quiet, warm and easy to wear with everything in your wardrobe.",
    details: [
      "18k gold vermeil, freshwater pearl",
      "Drop length 2.6 cm",
      "Push-back closure",
      "Each pearl is unique in shape",
    ],
  },
  {
    slug: "noor-emerald-ring",
    name: "Noor Emerald Ring",
    category: "Rings",
    price: 15600,
    image: "/images/ring-emerald.jpg",
    tagline: "A small emerald, a slim band",
    description:
      "A hand-cut emerald sits in a low gold setting on a thin band. Made to stack with a plain ring or to wear alone.",
    details: [
      "18k gold vermeil, natural emerald",
      "Sizes 10–18 (Indian sizing)",
      "Band width 1.8 mm",
      "Stone origin: Zambia",
    ],
    badge: "New",
  },
  {
    slug: "ira-gold-cuff",
    name: "Ira Gold Cuff",
    category: "Bracelets",
    price: 11800,
    image: "/images/cuff.jpg",
    tagline: "A smooth open cuff",
    description:
      "A wide polished cuff with soft rounded edges. It opens to sit gently on the wrist and needs no clasp.",
    details: [
      "22k gold-plated brass",
      "Inner diameter 6 cm, adjustable",
      "Width 8 mm",
      "Handmade in Jaipur",
    ],
  },
  {
    slug: "meera-ruby-bangle",
    name: "Meera Ruby Bangle",
    category: "Bracelets",
    price: 7200,
    image: "/images/bangle.jpg",
    tagline: "Slim bangle with a ruby point",
    description:
      "A narrow bangle with a single ruby at the centre. Wear one alone or build a stack of three.",
    details: [
      "18k gold vermeil, natural ruby",
      "Sizes 2.4 and 2.6",
      "Width 2 mm",
      "Made to stack",
    ],
  },
];

export const categories = ["All", "Necklaces", "Earrings", "Rings", "Bracelets"] as const;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const FREE_SHIPPING_OVER = 5000;
export const SHIPPING_FEE = 199;
