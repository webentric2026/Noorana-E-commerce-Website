/**
 * Central navigation configuration for House of Nooranaa.
 *
 * Everything the header renders (links, announcement, store information)
 * is driven from this file so destinations and copy can be updated in one
 * place. Do not hardcode URLs or contact details inside components.
 */

import { CATEGORY_META, CATEGORY_SLUGS } from "@/data/products";

export interface NavChild {
  label: string;
  href: string;
}

export interface CategoryGroup {
  label: string;
  href: string;
  subcategories: NavChild[];
}

export interface NavItem {
  label: string;
  href: string;
  /** When set, the item opens a dropdown instead of behaving as a plain link. */
  children?: NavChild[];
  /** Grouped mega-menu (Categories): headings with subcategory links. */
  groups?: CategoryGroup[];
  /** Dropdown presentation: wide multi-column mega menu or compact list. */
  menuVariant?: "mega" | "dropdown";
}

/** Shop by category destinations (launch catalogue categories). */
export const CATEGORIES: NavChild[] = [
  { label: "All Products", href: "/collections/all" },
  ...CATEGORY_SLUGS.map((slug) => ({
    label: CATEGORY_META[slug].label,
    href: `/collections/${slug}`,
  })),
];

/** Grouped category menu: each main category with its subcategory links
 *  (deep-linking the listing's subcategory filter). Mehru is a shortcut
 *  into Jhumkis & Jhumkas, not a separate category. */
export const CATEGORY_GROUPS: CategoryGroup[] = CATEGORY_SLUGS.map((slug) => {
  const meta = CATEGORY_META[slug];
  const subcategories: NavChild[] = [
    { label: `All ${meta.label}`, href: `/collections/${slug}` },
    ...meta.subcategories.map((sub) => ({
      label: sub.label,
      href: `/collections/${slug}?subcategory=${sub.slug}`,
    })),
  ];
  if (slug === "earrings") {
    subcategories.splice(2, 0, {
      label: "Mehru Earrings",
      href: "/collections/earrings?subcategory=jhumkis-jhumkas",
    });
  }
  return { label: meta.label, href: `/collections/${slug}`, subcategories };
});

/**
 * Occasion collections dropdown — the four tiers of Festive & Wedding
 * Wear, deep-linking each tier section on the collection page.
 */
/**
 * Occasion collections dropdown — each tier has its own dedicated page;
 * "All Collections" aggregates every tier on the Festive & Wedding
 * Wear page.
 */
export const COLLECTIONS: (NavChild & { slug: string })[] = [
  {
    label: "Festive",
    href: "/collections/festive",
    slug: "festive",
  },
  {
    label: "Wedding",
    href: "/collections/wedding",
    slug: "wedding",
  },
  {
    label: "Semi Bridal & Bridesmaid",
    href: "/collections/semi-bridal-bridesmaid",
    slug: "semi-bridal-bridesmaid",
  },
  {
    label: "Bridal",
    href: "/collections/bridal",
    slug: "bridal",
  },
  {
    label: "All Collections",
    href: "/collections/festive-wedding-wear",
    slug: "festive-wedding-wear",
  },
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
    groups: CATEGORY_GROUPS,
    menuVariant: "mega",
  },
  {
    label: "Collections",
    href: "/collections",
    children: COLLECTIONS.map(({ label, href }) => ({ label, href })),
    menuVariant: "dropdown",
  },
  { label: "Best Sellers", href: "/collections/best-sellers" },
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
  bestSellers: "/collections/best-sellers",
  ourStory: "/our-story",
  wishlist: "/wishlist",
  cart: "/cart",
  checkoutInformation: "/checkout/information",
  checkoutShipping: "/checkout/shipping",
  checkoutPayment: "/checkout/payment",
  trackOrder: "/track-order",
  account: "/account",
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forgot-password",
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
