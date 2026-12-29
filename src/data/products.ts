import type { StaticImageData } from "next/image";
import ring1 from "@/assets/products/rings/1.jpg";
import ring2 from "@/assets/products/rings/2.jpg";
import ring3 from "@/assets/products/rings/3.jpg";
import ring4 from "@/assets/products/rings/4.jpg";
import ring5 from "@/assets/products/rings/5.jpg";
import necklace1 from "@/assets/products/necklace/1.jpg";
import necklace2 from "@/assets/products/necklace/2.jpg";
import necklace3 from "@/assets/products/necklace/3.jpg";
import necklace4 from "@/assets/products/necklace/4.jpg";
import necklace5 from "@/assets/products/necklace/5.jpg";
import pendant1 from "@/assets/products/pendants/1.jpg";
import pendant2 from "@/assets/products/pendants/2.jpg";
import pendant3 from "@/assets/products/pendants/3.jpg";
import pendant4 from "@/assets/products/pendants/4.jpg";
import pendant5 from "@/assets/products/pendants/5.jpg";
import earring1 from "@/assets/products/earrings/1.jpg";
import earring2 from "@/assets/products/earrings/2.jpg";
import earring3 from "@/assets/products/earrings/3.jpg";
import earring4 from "@/assets/products/earrings/4.jpg";
import earring5 from "@/assets/products/earrings/5.jpg";
import bracelet1 from "@/assets/products/bracelets/1.jpg";
import bracelet2 from "@/assets/products/bracelets/2.jpg";
import bracelet3 from "@/assets/products/bracelets/3.jpg";
import bracelet4 from "@/assets/products/bracelets/4.jpg";
import bracelet5 from "@/assets/products/bracelets/5.jpg";

export type ProductCategory =
  "rings" | "necklaces" | "pendants" | "earrings" | "bracelets";

export interface Product {
  id: string;
  slug: string;
  /** Provisional descriptive name from photo inspection — confirm against
   *  the real catalogue before launch. */
  name: string;
  description: string;
  category: ProductCategory;
  /** INR. Null until the business supplies verified pricing — never
   *  rendered as ₹0 or a fabricated figure. */
  priceINR: number | null;
  compareAtPriceINR: number | null;
  images: StaticImageData[];
  /** Focal zoom for card display (see IMAGE_FOCUS below). */
  imageScale?: number;
  imageOrigin?: string;
  /** Metal-tone / finish labels derived from the photography. */
  colours: string[];
  styles: string[];
  /** ISO date used only for "Newest" sorting; null = catalogue order. */
  createdAt: string | null;
  featured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  material?: string;
  variants?: { label: string; value: string }[];
  inventory?: number;
}

export interface CategoryMeta {
  slug: ProductCategory;
  label: string;
  heading: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CATEGORY_META: Record<ProductCategory, CategoryMeta> = {
  rings: {
    slug: "rings",
    label: "Rings",
    heading: "Rings",
    description:
      "Explore rings that bring together contemporary elegance and distinctive design. Discover beautiful pieces to complement your personal style.",
    seoTitle: "Rings for Women | House of Nooranaa",
    seoDescription:
      "Explore elegant rings at House of Nooranaa. Discover distinctive jewellery designs to complement your personal style.",
  },
  necklaces: {
    slug: "necklaces",
    label: "Necklaces",
    heading: "Necklaces",
    description:
      "Discover necklaces designed to add elegance to every look, from delicate everyday styles to expressive statement pieces.",
    seoTitle: "Necklaces for Women | House of Nooranaa",
    seoDescription:
      "Discover beautiful necklaces at House of Nooranaa. Explore contemporary and traditional-inspired jewellery styles.",
  },
  pendants: {
    slug: "pendants",
    label: "Pendants",
    heading: "Pendants",
    description:
      "Explore thoughtfully styled pendants that add a personal touch to your jewellery collection.",
    seoTitle: "Pendants for Women | House of Nooranaa",
    seoDescription:
      "Shop elegant pendants at House of Nooranaa. Discover jewellery pieces designed to add a personal touch to your style.",
  },
  earrings: {
    slug: "earrings",
    label: "Earrings",
    heading: "Earrings",
    description:
      "From everyday essentials to eye-catching statement designs, discover earrings that celebrate your individual style.",
    seoTitle: "Earrings for Women | House of Nooranaa",
    seoDescription:
      "Explore beautiful earrings at House of Nooranaa, from everyday styles to expressive statement designs.",
  },
  bracelets: {
    slug: "bracelets",
    label: "Bracelets",
    heading: "Bracelets",
    description:
      "Explore elegant bracelets designed to complement your style, whether worn alone or layered together.",
    seoTitle: "Bracelets for Women | House of Nooranaa",
    seoDescription:
      "Discover elegant bracelets at House of Nooranaa. Explore versatile jewellery designs for everyday wear and special occasions.",
  },
};

export const ALL_PRODUCTS_META = {
  slug: "all" as const,
  label: "All Jewellery",
  heading: "All Jewellery",
  description:
    "Explore the complete House of Nooranaa collection, from elegant rings and necklaces to statement earrings, pendants and bracelets. Find jewellery that complements your style.",
  seoTitle: "All Jewellery Online | House of Nooranaa",
  seoDescription:
    "Explore the complete jewellery collection at House of Nooranaa. Shop rings, necklaces, pendants, earrings and bracelets designed to complement your style.",
};

export const CATEGORY_SLUGS = Object.keys(CATEGORY_META) as ProductCategory[];

// MOCK PRICES: priceINR / compareAtPriceINR values below are mock
// placeholders for design/testing — replace with verified business
// pricing before launch. Also supply material, inventory, createdAt
// and confirmed product names for every entry. Names/descriptions/
// colours/styles here are descriptive placeholders derived from
// inspecting each photograph.
export const PRODUCTS: Product[] = [
  // Rings
  {
    id: "ring-1",
    slug: "pink-cushion-halo-ring",
    name: "Pink Cushion Halo Ring",
    description:
      "A cushion-cut pink stone framed by a halo of clear stones on a polished band.",
    category: "rings",
    priceINR: 2499,
    compareAtPriceINR: 3499,
    images: [ring1],
    colours: ["Rose Gold"],
    styles: ["Statement"],
    createdAt: null,
  },
  {
    id: "ring-2",
    slug: "two-tone-band-rings",
    name: "Two-Tone Band Rings",
    description:
      "A pair of plain bands in contrasting gold-tone and silver-tone finishes.",
    category: "rings",
    priceINR: 1899,
    compareAtPriceINR: null,
    images: [ring2],
    colours: ["Gold", "Silver"],
    styles: ["Minimal", "Everyday"],
    createdAt: null,
  },
  {
    id: "ring-3",
    slug: "gold-knot-stone-ring",
    name: "Gold Knot Ring with Stone Accents",
    description:
      "A wraparound gold-tone knot design with small clear stone accents.",
    category: "rings",
    priceINR: 1299,
    compareAtPriceINR: null,
    images: [ring3],
    colours: ["Gold"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "ring-4",
    slug: "sculpted-gold-knot-ring",
    name: "Sculpted Gold Knot Ring",
    description: "A smooth sculpted knot silhouette in polished gold tone.",
    category: "rings",
    priceINR: 1499,
    compareAtPriceINR: 1999,
    images: [ring4],
    colours: ["Gold"],
    styles: ["Contemporary", "Minimal"],
    createdAt: null,
  },
  {
    id: "ring-5",
    slug: "interlocked-gold-band-rings",
    name: "Interlocked Gold Band Rings",
    description: "Two slim interlocked bands, one polished and one textured.",
    category: "rings",
    priceINR: 1199,
    compareAtPriceINR: null,
    images: [ring5],
    colours: ["Gold"],
    styles: ["Minimal", "Everyday"],
    createdAt: null,
  },
  // Necklaces
  {
    id: "necklace-1",
    slug: "gold-flower-pendant-necklace",
    name: "Gold Flower Pendant Necklace",
    description:
      "A white floral pendant suspended from a fine gold-tone chain.",
    category: "necklaces",
    priceINR: 1799,
    compareAtPriceINR: 2299,
    images: [necklace1],
    colours: ["Gold"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "necklace-2",
    slug: "silver-green-stone-station-necklace",
    name: "Silver Green Stone Station Necklace",
    description:
      "A delicate silver-tone chain with evenly spaced green stone drops.",
    category: "necklaces",
    priceINR: 1499,
    compareAtPriceINR: null,
    images: [necklace2],
    colours: ["Silver"],
    styles: ["Contemporary", "Minimal"],
    createdAt: null,
  },
  {
    id: "necklace-3",
    slug: "layered-gold-necklace-set",
    name: "Layered Gold Necklace Set",
    description:
      "Layered gold-tone chains with a straight bar pendant, styled together.",
    category: "necklaces",
    priceINR: 2199,
    compareAtPriceINR: 2799,
    images: [necklace3],
    colours: ["Gold"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "necklace-4",
    slug: "gold-bow-charm-necklace",
    name: "Gold Bow Charm Necklace",
    description: "A flat gold-tone chain with bow, pearl and crystal charms.",
    category: "necklaces",
    priceINR: 1899,
    compareAtPriceINR: null,
    images: [necklace4],
    colours: ["Gold"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "necklace-5",
    slug: "gold-filigree-collar-necklace",
    name: "Gold Filigree Collar Necklace",
    description: "A wide openwork filigree collar necklace with linked panels.",
    category: "necklaces",
    priceINR: 3499,
    compareAtPriceINR: 4499,
    images: [necklace5],
    colours: ["Gold"],
    styles: ["Statement", "Festive"],
    createdAt: null,
  },
  // Pendants
  {
    id: "pendant-1",
    slug: "oval-stone-pendant",
    name: "Oval Stone Pendant",
    description:
      "An oval clear stone held in a sculpted silver-tone frame on a fine chain.",
    category: "pendants",
    priceINR: 1599,
    compareAtPriceINR: null,
    images: [pendant1],
    colours: ["Silver"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "pendant-2",
    slug: "textured-gold-heart-pendant",
    name: "Textured Gold Heart Pendant",
    description: "A textured heart pendant on a fine chain.",
    category: "pendants",
    priceINR: 1299,
    compareAtPriceINR: 1699,
    images: [pendant2],
    colours: ["Rose Gold"],
    styles: ["Everyday", "Traditional"],
    createdAt: null,
  },
  {
    id: "pendant-3",
    slug: "initial-heart-pendant",
    name: "Initial Heart Pendant",
    description: "A heart-shaped tag pendant with an engraved initial.",
    category: "pendants",
    priceINR: 999,
    compareAtPriceINR: null,
    images: [pendant3],
    colours: ["Silver"],
    styles: ["Everyday", "Minimal"],
    createdAt: null,
  },
  {
    id: "pendant-4",
    slug: "green-stone-pendant",
    name: "Green Stone Pendant",
    description: "A rectangular green stone in a polished gold-tone frame.",
    category: "pendants",
    priceINR: 1899,
    compareAtPriceINR: 2499,
    images: [pendant4],
    colours: ["Gold"],
    styles: ["Statement"],
    createdAt: null,
  },
  {
    id: "pendant-5",
    slug: "ballerina-pendant-necklace",
    name: "Ballerina Pendant Necklace",
    description:
      "A ballerina figure pendant with an enamelled tutu on a fine chain.",
    category: "pendants",
    priceINR: 1499,
    compareAtPriceINR: null,
    images: [pendant5],
    colours: ["Gold"],
    styles: ["Everyday", "Statement"],
    createdAt: null,
  },
  // Earrings
  {
    id: "earring-1",
    slug: "leaf-wreath-crystal-earrings",
    name: "Leaf Wreath Crystal Earrings",
    description: "Oval wreaths of marquise clear stones with leaf accents.",
    category: "earrings",
    priceINR: 2299,
    compareAtPriceINR: 2999,
    images: [earring1],
    colours: ["Silver", "Gold"],
    styles: ["Statement", "Festive"],
    createdAt: null,
  },
  {
    id: "earring-2",
    slug: "gold-crystal-stud-earrings",
    name: "Gold Crystal Stud Earrings",
    description: "Round clear stones in smooth gold-tone bezel settings.",
    category: "earrings",
    priceINR: 1199,
    compareAtPriceINR: null,
    images: [earring2],
    colours: ["Gold"],
    styles: ["Everyday", "Minimal"],
    createdAt: null,
  },
  {
    id: "earring-3",
    slug: "silver-gold-pearl-jhumka-earrings",
    name: "Silver and Gold Pearl Jhumka Earrings",
    description: "Dome jhumka earrings with spiral detailing and pearl drops.",
    category: "earrings",
    priceINR: 1799,
    compareAtPriceINR: 2199,
    images: [earring3],
    colours: ["Silver", "Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
  {
    id: "earring-4",
    slug: "tricolour-floral-drop-earrings",
    name: "Tricolour Floral Drop Earrings",
    description:
      "Three floral tiers in gold, rose and silver tones with drop pendants.",
    category: "earrings",
    priceINR: 2499,
    compareAtPriceINR: 3199,
    images: [earring4],
    colours: ["Multicolour"],
    styles: ["Statement", "Festive"],
    createdAt: null,
  },
  {
    id: "earring-5",
    slug: "minimal-gold-oval-drop-earrings",
    name: "Minimal Gold Oval Drop Earrings",
    description: "Slim oval drops suspended from fine gold-tone hooks.",
    category: "earrings",
    priceINR: 999,
    compareAtPriceINR: 1299,
    images: [earring5],
    colours: ["Gold"],
    styles: ["Minimal", "Everyday"],
    createdAt: null,
  },
  // Bracelets
  {
    id: "bracelet-1",
    slug: "crystal-halo-layered-bracelet",
    name: "Crystal Halo Layered Bracelet",
    description:
      "A layered gold-tone chain bracelet with crystal halo discs and bead stations.",
    category: "bracelets",
    priceINR: 1999,
    compareAtPriceINR: 2499,
    images: [bracelet1],
    colours: ["Rose Gold"],
    styles: ["Contemporary", "Festive"],
    createdAt: null,
  },
  {
    id: "bracelet-2",
    slug: "crystal-halo-bracelet",
    name: "Crystal Halo Bracelet",
    description:
      "A double-chain bracelet centred with a crystal halo disc and bead stations.",
    category: "bracelets",
    priceINR: 1499,
    compareAtPriceINR: null,
    images: [bracelet2],
    colours: ["Rose Gold"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "bracelet-3",
    slug: "twisted-bangle-pair",
    name: "Twisted Bangle Pair",
    description:
      "A pair of twisted bangles in contrasting gold and silver tones.",
    category: "bracelets",
    priceINR: 1799,
    compareAtPriceINR: 2299,
    images: [bracelet3],
    colours: ["Gold", "Silver"],
    styles: ["Contemporary", "Everyday"],
    createdAt: null,
  },
  {
    id: "bracelet-4",
    slug: "gold-link-bracelet",
    name: "Gold Link Bracelet",
    description: "An oval-link chain bracelet in polished gold tone.",
    category: "bracelets",
    priceINR: 1299,
    compareAtPriceINR: null,
    images: [bracelet4],
    colours: ["Gold"],
    styles: ["Everyday", "Minimal"],
    createdAt: null,
  },
  {
    id: "bracelet-5",
    slug: "textured-gold-bangle-pair",
    name: "Textured Gold Bangle Pair",
    description: "A pair of textured, diamond-cut gold-tone bangles.",
    category: "bracelets",
    priceINR: 2199,
    compareAtPriceINR: 2799,
    images: [bracelet5],
    colours: ["Gold"],
    styles: ["Traditional", "Festive"],
    createdAt: null,
  },
];

/**
 * Per-product focal zoom for card display: scales the photograph around
 * the jewellery itself so every piece occupies a consistent ~65–75% of
 * its card frame without distortion. Tuned by inspecting each photo;
 * 1 = as shot.
 */
const IMAGE_FOCUS: Record<string, { scale: number; origin: string }> = {
  "ring-1": { scale: 1, origin: "50% 45%" },
  "ring-2": { scale: 1.9, origin: "50% 50%" },
  "ring-3": { scale: 1.9, origin: "55% 52%" },
  "ring-4": { scale: 2, origin: "50% 53%" },
  "ring-5": { scale: 1.8, origin: "48% 52%" },
  "necklace-1": { scale: 2.2, origin: "50% 50%" },
  "necklace-2": { scale: 1.15, origin: "50% 50%" },
  "necklace-3": { scale: 1, origin: "50% 45%" },
  "necklace-4": { scale: 1.6, origin: "58% 62%" },
  "necklace-5": { scale: 1, origin: "50% 50%" },
  "pendant-1": { scale: 1.8, origin: "50% 48%" },
  "pendant-2": { scale: 2, origin: "52% 50%" },
  "pendant-3": { scale: 1.8, origin: "51% 58%" },
  "pendant-4": { scale: 1.35, origin: "48% 45%" },
  "pendant-5": { scale: 2.4, origin: "50% 48%" },
  "earring-1": { scale: 1, origin: "50% 50%" },
  "earring-2": { scale: 1.7, origin: "50% 50%" },
  "earring-3": { scale: 1.35, origin: "50% 52%" },
  "earring-4": { scale: 1.7, origin: "60% 45%" },
  "earring-5": { scale: 1.5, origin: "50% 45%" },
  "bracelet-1": { scale: 1.15, origin: "50% 48%" },
  "bracelet-2": { scale: 1.3, origin: "48% 45%" },
  "bracelet-3": { scale: 1.6, origin: "50% 48%" },
  "bracelet-4": { scale: 1.7, origin: "50% 47%" },
  "bracelet-5": { scale: 1.7, origin: "48% 52%" },
};

for (const product of PRODUCTS) {
  const focus = IMAGE_FOCUS[product.id];
  if (focus) {
    product.imageScale = focus.scale;
    product.imageOrigin = focus.origin;
  }
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
