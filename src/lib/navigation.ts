/**
 * Central navigation configuration for House of Nooranaa.
 *
 * Everything the header renders (links, announcement, store information)
 * is driven from this file so destinations and copy can be updated in one
 * place. Do not hardcode URLs or contact details inside components.
 */

export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** When set, the item opens a dropdown instead of behaving as a plain link. */
  children?: NavChild[];
  /** Dropdown presentation: wide multi-column mega menu or compact list. */
  menuVariant?: "mega" | "dropdown";
}

/** Shop by category destinations. Only categories that exist in the catalogue. */
export const CATEGORIES: NavChild[] = [
  { label: "All Products", href: "/collections/all" },
  { label: "Rings", href: "/collections/rings" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Pendants", href: "/collections/pendants" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Bracelets", href: "/collections/bracelets" },
];

/** Curated collections. Only collections that exist in the catalogue. */
export const COLLECTIONS: (NavChild & { slug: string })[] = [
  {
    label: "Signature Collection",
    href: "/collections/signature",
    slug: "signature",
  },
  {
    label: "Everyday Collection",
    href: "/collections/everyday",
    slug: "everyday",
  },
  {
    label: "Festive Collection",
    href: "/collections/festive",
    slug: "festive",
  },
  { label: "Bridal Collection", href: "/collections/bridal", slug: "bridal" },
];

/** Zodiac landing page. NEEDS CONFIRMATION: confirm Zodiac products exist before launch. */
export const ZODIAC_COLLECTION = {
  label: "Zodiac Collection",
  slug: "zodiac",
  href: "/collections/zodiac",
};

/** Primary navigation row, in display order. */
export const PRIMARY_NAVIGATION: NavItem[] = [
  {
    label: "Categories",
    href: "/collections/all",
    children: CATEGORIES,
    menuVariant: "mega",
  },
  {
    label: "Collections",
    href: "/collections",
    children: COLLECTIONS.map(({ label, href }) => ({ label, href })),
    menuVariant: "dropdown",
  },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

/**
 * Announcement bar content.
 * MOCK OFFER placeholder — replace with the confirmed business promotion
 * (terms, dates, code) before launch; do not publish until verified.
 */
export const ANNOUNCEMENT = {
  text: "Festive Offer · Flat 15% Off Sitewide · Code NOORANA15",
  href: "/collections/all",
};

/**
 * Store information shown in the header and footer.
 * Official phone supplied by the business; store locator destination
 * remains /contact until a store page exists.
 */
export const SITE_CONTACT = {
  storesLabel: "Our Stores",
  storesHref: "/contact",
  phoneDisplay: "93157 03428",
  phoneHref: "tel:+919315703428",
  contactHref: "/contact",
};

export const ROUTES = {
  home: "/",
  shop: "/shop",
  collections: "/collections",
  bestSellers: "/best-sellers",
  ourStory: "/our-story",
  wishlist: "/wishlist",
  cart: "/cart",
  account: "/account/login",
  search: "/search",
  contact: "/contact",
} as const;

/** Category slug lookup (last path segment) used by the legacy
 *  /shop/[category] pages; canonical listings live under /collections. */
export const CATEGORY_BY_SLUG = new Map(
  CATEGORIES.filter((c) => c.href !== "/collections/all").map((c) => [
    c.href.split("/").pop() as string,
    c,
  ]),
);

/** Collection slug lookup used by /collections/[slug] pages (includes Zodiac). */
export const COLLECTION_BY_SLUG = new Map<string, NavChild & { slug: string }>([
  ...COLLECTIONS.map((c) => [c.slug, c] as const),
  [ZODIAC_COLLECTION.slug, ZODIAC_COLLECTION],
]);
