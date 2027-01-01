import type { StaticImageData } from "next/image";
import product1a from "@/assets/products/product-1/1.png";
import product1b from "@/assets/products/product-1/2.png";
import product1c from "@/assets/products/product-1/3.png";
import product2a from "@/assets/products/product-2/1.png";
import product2b from "@/assets/products/product-2/2.png";
import product2c from "@/assets/products/product-2/3.png";
import product2d from "@/assets/products/product-2/4.png";
import product3a from "@/assets/products/product-3/1.png";
import product3b from "@/assets/products/product-3/2.png";
import product3c from "@/assets/products/product-3/3.png";
import product3d from "@/assets/products/product-3/4.png";
import product4a from "@/assets/products/product-4/img_1551.png";
import product4b from "@/assets/products/product-4/2.png";
import product4c from "@/assets/products/product-4/3.png";
import product4d from "@/assets/products/product-4/4.png";
import product5a from "@/assets/products/product-5/1.png";
import product5b from "@/assets/products/product-5/2.png";
import product5c from "@/assets/products/product-5/3.png";
import product6a from "@/assets/products/product-6/1.png";
import product6b from "@/assets/products/product-6/2.png";
import product6c from "@/assets/products/product-6/3.png";
import product7a from "@/assets/products/product-7/1.png";
import product7b from "@/assets/products/product-7/2.png";
import product7c from "@/assets/products/product-7/3.png";
import product7d from "@/assets/products/product-7/4.png";
import nathPeacockFlat from "@/assets/products/marathi-naths/IMG_1601.JPG.jpeg";
import nathPeacockWorn from "@/assets/products/marathi-naths/2.jpeg";
import nathCrescentFlat from "@/assets/products/marathi-naths/5.jpeg";
import nathCrescentWorn from "@/assets/products/marathi-naths/7.jpeg";
import nathDolphinFlat from "@/assets/products/marathi-naths/3.jpeg";
import nathDolphinWorn from "@/assets/products/marathi-naths/4.jpeg";
import nathBluePeacockFlat from "@/assets/products/marathi-naths/6.jpeg";
import nathBluePeacockWorn from "@/assets/products/marathi-naths/8.jpeg";
import nathFishFlat from "@/assets/products/marathi-naths/10.jpeg";
import nathFishWorn from "@/assets/products/marathi-naths/9.jpeg";

/**
 * Launch catalogue (client-provided imagery only — demo assets under
 * `src/assets/products/demo-products/` are NEVER imported here).
 *
 * Products are classified on three independent dimensions:
 * - mainCategory: what type of jewellery this is (necklaces / earrings /
 *   nose-jewelry — the launch categories)
 * - subcategory: style grouping within the main category
 * - occasionCollection + occasionTier: the Festive & Wedding Wear
 *   occasion collection and its three tiers (festive / semi-bridal /
 *   bridal). Nose jewellery sits outside the festive tiers.
 */
export type MainCategory = "necklaces" | "earrings" | "nose-jewelry";

export type OccasionTier = "festive" | "semi-bridal" | "bridal";

export interface Product {
  id: string;
  slug: string;
  /** Provisional descriptive name from photo inspection — confirm
   *  against the client's catalogue before launch. */
  name: string;
  description: string;
  mainCategory: MainCategory;
  subcategory: string;
  occasionCollection: "festive-wedding-wear" | null;
  occasionTier: OccasionTier | null;
  /** INR. Null until verified business pricing is supplied — never
   *  rendered as ₹0 or an invented figure. */
  priceINR: number | null;
  compareAtPriceINR: number | null;
  images: StaticImageData[];
  /** Focal zoom for card display (uniform scale around the piece). */
  imageScale?: number;
  imageOrigin?: string;
  /** Metal-tone / finish labels derived from the photography. */
  colours: string[];
  styles: string[];
  /** ISO date used only for "Newest" sorting; null = catalogue order. */
  createdAt: string | null;
  badge?: string;
  featured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  material?: string;
  variants?: { label: string; value: string }[];
  inventory?: number;
}

export interface SubcategoryMeta {
  slug: string;
  label: string;
}

export interface CategoryMeta {
  slug: MainCategory;
  label: string;
  heading: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  subcategories: SubcategoryMeta[];
}

export const CATEGORY_META: Record<MainCategory, CategoryMeta> = {
  necklaces: {
    slug: "necklaces",
    label: "Necklaces",
    heading: "Necklaces",
    description:
      "Discover an exquisite selection of Indian necklaces inspired by heritage, traditional artistry and bridal elegance. From statement chokers and temple-inspired designs to delicate pieces, explore jewellery for every special occasion.",
    seoTitle: "Traditional & Bridal Necklaces | House of Nooranaa",
    seoDescription:
      "Explore heritage necklaces, traditional chokers, delicate designs and temple-inspired jewellery at House of Nooranaa.",
    subcategories: [
      { slug: "heritage-bridal", label: "Heritage & Bridal Necklaces" },
      { slug: "chokers", label: "Chokers" },
      { slug: "delicate-minimal", label: "Delicate & Minimal" },
      { slug: "temple", label: "Temple Jewellery Necklaces" },
    ],
  },
  earrings: {
    slug: "earrings",
    label: "Earrings",
    heading: "Earrings",
    description:
      "Explore traditional Indian earrings that celebrate heritage and distinctive design. Discover intricate jhumkis, elegant studs, ear cuffs and traditional Bugadi styles.",
    seoTitle: "Traditional Indian Earrings & Jhumkas | House of Nooranaa",
    seoDescription:
      "Discover traditional jhumkas, Mehru earrings, ear cuffs, Bugadi and elegant studs at House of Nooranaa.",
    subcategories: [
      { slug: "jhumkis-jhumkas", label: "Jhumkis & Jhumkas" },
      { slug: "ear-cuffs-bugadi", label: "Ear Cuffs & Bugadi" },
      { slug: "studs", label: "Studs" },
    ],
  },
  "nose-jewelry": {
    slug: "nose-jewelry",
    label: "Nose Jewelry",
    heading: "Nose Jewelry",
    description:
      "Celebrate the beauty of traditional Indian nose jewellery with distinctive Marathi Nath designs, inspired by cultural heritage and timeless elegance.",
    seoTitle: "Marathi Nath Nose Jewellery | House of Nooranaa",
    seoDescription:
      "Explore traditional Marathi Nath designs at House of Nooranaa, celebrating the beauty of Indian jewellery heritage.",
    subcategories: [{ slug: "marathi-naths", label: "Marathi Naths" }],
  },
};

export const SUBCATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  Object.values(CATEGORY_META).flatMap((category) =>
    category.subcategories.map((sub) => [sub.slug, sub.label]),
  ),
);

export const OCCASION_TIERS: Record<OccasionTier, string> = {
  festive: "Festive & Wedding Wear",
  "semi-bridal": "Semi-Bridal & Bridesmaid",
  bridal: "Bridal / Bride Only",
};

export const ALL_PRODUCTS_META = {
  slug: "all" as const,
  label: "All Products",
  heading: "All Products",
  description:
    "Explore the complete House of Nooranaa collection — festive and bridal necklaces, traditional earrings and Marathi naths. Find jewellery that complements your style.",
  seoTitle: "All Jewellery Online | House of Nooranaa",
  seoDescription:
    "Explore the complete jewellery collection at House of Nooranaa. Shop necklaces, earrings and nose jewellery designed to complement your style.",
};

/**
 * Mock-curated Best Sellers selection for frontend testing: products
 * flagged `isBestSeller` below. No sales data exists yet — replace
 * with a sales-based ranking (paid orders via Supabase) when order
 * history is available; never present this as measured popularity.
 */
export const BEST_SELLERS_META = {
  slug: "best-sellers" as const,
  label: "Best Sellers",
  heading: "Best Sellers",
  eyebrow: "The Nooranaa Favourites",
  description:
    "Discover the pieces that have captured hearts. Explore our most-loved jewellery, thoughtfully chosen by customers who appreciate timeless Indian elegance.",
  seoTitle: "Best Sellers | House of Nooranaa",
  seoDescription:
    "Discover the best-selling jewellery from House of Nooranaa. Explore customer favourites and timeless Indian jewellery designed for your special moments.",
};

export function getBestSellers(): Product[] {
  return PRODUCTS.filter((product) => product.isBestSeller);
}

export const CATEGORY_SLUGS = Object.keys(CATEGORY_META) as MainCategory[];

// MOCK PRICES: every priceINR below is a placeholder figure for
// design/testing only — replace with client-approved pricing (and any
// compare-at prices) before launch; do not treat as real prices.
// TODO (business data): supply verified material, inventory, createdAt
// and confirmed product names for every entry. Names/descriptions/
// colours/styles are descriptive placeholders from the photographs.
export const PRODUCTS: Product[] = [
  // Festive & Wedding Wear — Tier 1: Festive (products 1–4)
  {
    id: "product-1",
    slug: "heritage-temple-pendant-necklace-set",
    name: "Heritage Temple Pendant Necklace Set",
    description:
      "A wide multi-strand gold-tone necklace with a circular temple pendant and matching earrings, detailed with green and ruby-tone stones and pearl accents.",
    mainCategory: "necklaces",
    subcategory: "heritage-bridal",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 2499,
    compareAtPriceINR: null,
    images: [product1a, product1b, product1c],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive", "Statement"],
    createdAt: null,
  },
  {
    id: "product-2",
    slug: "beaded-temple-pendant-necklace-set",
    name: "Beaded Temple Pendant Necklace Set",
    description:
      "A beaded gold-tone necklace with a green centrepiece and ruby-tone drop, with matching earrings.",
    mainCategory: "necklaces",
    subcategory: "delicate-minimal",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 1499,
    compareAtPriceINR: null,
    images: [product2a, product2b, product2c, product2d],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-3",
    isBestSeller: true,
    slug: "square-motif-choker-necklace-set",
    name: "Square Motif Choker Necklace Set",
    description:
      "A wide gold-tone choker with square stone motifs, a beaded mesh fringe and matching jhumka earrings.",
    mainCategory: "necklaces",
    subcategory: "chokers",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 1999,
    compareAtPriceINR: null,
    images: [product3a, product3b, product3c, product3d],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive", "Statement"],
    createdAt: null,
  },
  {
    id: "product-4",
    slug: "fan-temple-pendant-necklace-set",
    name: "Fan Temple Pendant Necklace Set",
    description:
      "A gold-tone necklace with a fan-shaped temple pendant set with ruby-tone stones, with matching arch earrings.",
    mainCategory: "necklaces",
    subcategory: "temple",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 1799,
    compareAtPriceINR: null,
    images: [product4a, product4b, product4c, product4d],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  // Festive & Wedding Wear — Tier 2: Semi-Bridal & Bridesmaid (products 5–6)
  {
    id: "product-5",
    isBestSeller: true,
    slug: "pearl-beaded-pendant-necklace-set",
    name: "Pearl Beaded Pendant Necklace Set",
    description:
      "A multi-strand pearl, ruby and emerald bead necklace with tall oval gold-tone pendant and matching jhumka earrings.",
    mainCategory: "necklaces",
    subcategory: "heritage-bridal",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "semi-bridal",
    priceINR: 2999,
    compareAtPriceINR: null,
    images: [product5a, product5b, product5c],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-6",
    slug: "round-filigree-pendant-necklace-set",
    name: "Round Filigree Pendant Necklace Set",
    description:
      "A multi-strand pearl and bead necklace with a round filigree pendant and matching jhumka earrings.",
    mainCategory: "necklaces",
    subcategory: "temple",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "semi-bridal",
    priceINR: 2799,
    compareAtPriceINR: null,
    images: [product6a, product6b, product6c],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  // Festive & Wedding Wear — Tier 3: Bridal / Bride Only (product 7, hero)
  {
    id: "product-7",
    isBestSeller: true,
    slug: "elephant-choker-bridal-set",
    name: "Elephant Choker Bridal Set",
    description:
      "An elaborate statement choker set featuring intricate elephant-inspired detailing, complemented by a matching maang tikka. A distinctive bridal ensemble designed for the bride's most special moments.",
    mainCategory: "necklaces",
    subcategory: "chokers",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "bridal",
    badge: "Bridal Exclusive",
    priceINR: 4999,
    compareAtPriceINR: null,
    images: [product7a, product7b, product7c, product7d],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive", "Statement"],
    createdAt: null,
  },
  // Earrings — the matching earrings from each necklace set, listed
  // standalone in the Earrings section (dedicated earrings photo first
  // where one exists; otherwise the clearest worn/flat view). Products
  // 5 and 6 share one earring design, so it appears once with views
  // from both sets. All are traditional dangler styles, catalogued
  // under Jhumkis & Jhumkas; no Ear Cuffs & Bugadi or Studs designs
  // were supplied.
  {
    id: "product-1-earrings",
    slug: "temple-oval-drop-earrings",
    name: "Temple Oval Drop Earrings",
    description:
      "Gold-tone oval drop earrings with green centres, pearl borders, ruby-tone floral tops and bead-cluster drops. Additional views show the earrings with their matching necklace set.",
    mainCategory: "earrings",
    subcategory: "jhumkis-jhumkas",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    // MOCK PRICE — placeholder only, replace before launch.
    priceINR: 999,
    compareAtPriceINR: null,
    images: [product1a, product1c, product1b],
    imageScale: 1.3,
    imageOrigin: "50% 28%",
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-2-earrings",
    slug: "floral-chandbali-drop-earrings",
    name: "Floral Chandbali Drop Earrings",
    description:
      "Gold-tone floral drop earrings with green and ruby-tone stones, a ruby teardrop and hanging bead clusters. Additional views show the earrings with their matching necklace set.",
    mainCategory: "earrings",
    subcategory: "jhumkis-jhumkas",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 799,
    compareAtPriceINR: null,
    images: [product2b, product2a, product2c, product2d],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-3-earrings",
    isBestSeller: true,
    slug: "floral-dome-jhumka-earrings",
    name: "Floral Dome Jhumka Earrings",
    description:
      "Gold-tone jhumka earrings with floral tops, green and ruby-tone stones and dome bells with bead drops. Additional views show the earrings with their matching choker set.",
    mainCategory: "earrings",
    subcategory: "jhumkis-jhumkas",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 899,
    compareAtPriceINR: null,
    images: [product3b, product3a, product3c],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-4-earrings",
    isBestSeller: true,
    slug: "green-enamel-arch-drop-earrings",
    name: "Green Enamel Arch Drop Earrings",
    description:
      "Gold-tone drop earrings with round ruby-centred tops, green enamel arch panels and dangling bead clusters. Additional views show the earrings with their matching necklace set.",
    mainCategory: "earrings",
    subcategory: "jhumkis-jhumkas",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "festive",
    priceINR: 999,
    compareAtPriceINR: null,
    images: [product4b, product4a, product4c, product4d],
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-5-6-earrings",
    slug: "floral-filigree-jhumka-earrings",
    name: "Floral Filigree Jhumka Earrings",
    description:
      "Gold-tone jhumka earrings with floral tops, green and ruby-tone stones, filigree dome bells and ball drops. Additional views show the earrings with their matching necklace sets.",
    mainCategory: "earrings",
    subcategory: "jhumkis-jhumkas",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "semi-bridal",
    // MOCK PRICE — placeholder only, replace before launch.
    priceINR: 1099,
    compareAtPriceINR: null,
    images: [product5c, product6a, product5a, product6b],
    imageScale: 1.7,
    imageOrigin: "10% 28%",
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "product-7-earrings",
    slug: "green-diamond-pearl-drop-earrings",
    name: "Green Diamond Pearl Drop Earrings",
    description:
      "Gold-tone bridal drop earrings with green diamond-shaped centres, pearl borders, floral ruby-tone tops and pearl drops. Additional views show the earrings with the bridal choker set.",
    mainCategory: "earrings",
    subcategory: "jhumkis-jhumkas",
    occasionCollection: "festive-wedding-wear",
    occasionTier: "bridal",
    // MOCK PRICE — placeholder only, replace before launch.
    priceINR: 1299,
    compareAtPriceINR: null,
    images: [product7a, product7c, product7d],
    imageScale: 1.15,
    imageOrigin: "50% 36%",
    colours: ["Gold", "Multicolour"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  // Nose Jewelry — Marathi Naths (five designs, flat + worn views each)
  {
    id: "nath-peacock",
    isBestSeller: true,
    slug: "peacock-marathi-nath",
    name: "Peacock Marathi Nath",
    description:
      "A peacock crescent nose ring with a ruby-tone teardrop, pearl surround and bead drops.",
    mainCategory: "nose-jewelry",
    subcategory: "marathi-naths",
    occasionCollection: null,
    occasionTier: null,
    priceINR: 699,
    compareAtPriceINR: null,
    images: [nathPeacockFlat, nathPeacockWorn],
    imageScale: 1.25,
    imageOrigin: "50% 50%",
    colours: ["Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "nath-crescent-floral",
    slug: "floral-crescent-marathi-nath",
    name: "Floral Crescent Marathi Nath",
    description:
      "A crescent nose ring with a ruby-tone floral cluster, blue enamel curve and pearl drops.",
    mainCategory: "nose-jewelry",
    subcategory: "marathi-naths",
    occasionCollection: null,
    occasionTier: null,
    priceINR: 599,
    compareAtPriceINR: null,
    images: [nathCrescentFlat, nathCrescentWorn],
    imageScale: 1.25,
    imageOrigin: "50% 50%",
    colours: ["Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "nath-dolphin",
    slug: "dolphin-marathi-nath",
    name: "Dolphin Marathi Nath",
    description:
      "A dolphin-motif nose ring with clear stones, pearl edging and bead drops.",
    mainCategory: "nose-jewelry",
    subcategory: "marathi-naths",
    occasionCollection: null,
    occasionTier: null,
    priceINR: 549,
    compareAtPriceINR: null,
    images: [nathDolphinFlat, nathDolphinWorn],
    imageScale: 1.25,
    imageOrigin: "50% 50%",
    colours: ["Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "nath-blue-peacock",
    slug: "blue-peacock-marathi-nath",
    name: "Blue Peacock Marathi Nath",
    description:
      "A peacock nose ring with blue enamel plumage, clear stones and a ruby-tone drop.",
    mainCategory: "nose-jewelry",
    subcategory: "marathi-naths",
    occasionCollection: null,
    occasionTier: null,
    priceINR: 649,
    compareAtPriceINR: null,
    images: [nathBluePeacockFlat, nathBluePeacockWorn],
    imageScale: 1.25,
    imageOrigin: "50% 50%",
    colours: ["Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "nath-fish",
    isBestSeller: true,
    slug: "fish-marathi-nath",
    name: "Fish Marathi Nath",
    description:
      "A fish-motif nose ring pavé-set with clear stones and bead drops.",
    mainCategory: "nose-jewelry",
    subcategory: "marathi-naths",
    occasionCollection: null,
    occasionTier: null,
    priceINR: 549,
    compareAtPriceINR: null,
    images: [nathFishFlat, nathFishWorn],
    imageScale: 1.25,
    imageOrigin: "50% 50%",
    colours: ["Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
];

export function getProductsByCategory(category: MainCategory): Product[] {
  return PRODUCTS.filter((product) => product.mainCategory === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getFestiveProducts(): Product[] {
  return PRODUCTS.filter(
    (product) => product.occasionCollection === "festive-wedding-wear",
  );
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
