"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import {
  ALL_PRODUCTS_META,
  BEST_SELLERS_META,
  CATEGORY_META,
  CATEGORY_SLUGS,
  OCCASION_TIERS,
  PRODUCTS,
  SUBCATEGORY_LABELS,
  formatINR,
  type MainCategory,
  type Product,
} from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import {
  EMPTY_FILTERS,
  ProductFilters,
  type ProductFilterState,
} from "@/components/products/ProductFilters";
import { ROUTES } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type ListingSlug = MainCategory | "all" | "best-sellers";
type SortKey =
  | "recommended"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
];

const PAGE_SIZE = 12;
const STYLE_ORDER = [
  "Traditional",
  "Contemporary",
  "Minimal",
  "Statement",
  "Everyday",
  "Festive",
];
const COLOUR_ORDER = ["Gold", "Silver", "Rose Gold", "Multicolour"];

function sortProducts(products: Product[], sort: SortKey): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "newest":
      sorted.sort((a, b) =>
        (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
      );
      break;
    case "price-asc":
      sorted.sort(
        (a, b) =>
          (a.priceINR ?? Number.POSITIVE_INFINITY) -
          (b.priceINR ?? Number.POSITIVE_INFINITY),
      );
      break;
    case "price-desc":
      sorted.sort(
        (a, b) =>
          (b.priceINR ?? Number.NEGATIVE_INFINITY) -
          (a.priceINR ?? Number.NEGATIVE_INFINITY),
      );
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      break; // Recommended = catalogue order
  }
  return sorted;
}

/**
 * Reusable category listing: breadcrumb + intro, toolbar with sort and
 * active-filter chips, filter sidebar (desktop) / drawer (mobile), and
 * the product grid with Load More. Used for every category page and for
 * the All Jewellery view (slug "all"), which additionally enables the
 * multi-category filter.
 */
export function CategoryListing({
  slug,
  initialSubcategory,
}: {
  slug: ListingSlug;
  initialSubcategory?: string;
}) {
  const isAll = slug === "all";
  const isBestSellers = slug === "best-sellers";
  const meta = isBestSellers
    ? BEST_SELLERS_META
    : isAll
      ? ALL_PRODUCTS_META
      : CATEGORY_META[slug];

  const [filters, setFilters] = useState<ProductFilterState>(() => ({
    ...EMPTY_FILTERS,
    subcategories: initialSubcategory ? [initialSubcategory] : [],
  }));
  const [sort, setSort] = useState<SortKey>("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const baseProducts = useMemo(
    () =>
      isBestSellers
        ? PRODUCTS.filter((product) => product.isBestSeller)
        : isAll
          ? PRODUCTS
          : PRODUCTS.filter((product) => product.mainCategory === slug),
    [isAll, isBestSellers, slug],
  );

  const priceBounds = useMemo(() => {
    const prices = baseProducts
      .map((p) => p.priceINR)
      .filter((p): p is number => p !== null);
    if (prices.length === 0) return null;
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [baseProducts]);

  const styleOptions = useMemo(
    () =>
      STYLE_ORDER.filter((style) =>
        baseProducts.some((p) => p.styles.includes(style)),
      ),
    [baseProducts],
  );

  const colourOptions = useMemo(
    () =>
      COLOUR_ORDER.filter((colour) =>
        baseProducts.some((p) => p.colours.includes(colour)),
      ),
    [baseProducts],
  );

  const filtered = useMemo(() => {
    return baseProducts.filter((product) => {
      if (
        (isAll || isBestSellers) &&
        filters.categories.length > 0 &&
        !filters.categories.includes(product.mainCategory)
      ) {
        return false;
      }
      if (
        filters.subcategories.length > 0 &&
        !filters.subcategories.includes(product.subcategory)
      ) {
        return false;
      }
      if (
        filters.occasions.length > 0 &&
        !(
          product.occasionTier &&
          filters.occasions.includes(product.occasionTier)
        )
      ) {
        return false;
      }
      if (
        product.priceINR === null
          ? filters.priceMin !== null || filters.priceMax !== null
          : (filters.priceMin !== null &&
              product.priceINR < filters.priceMin) ||
            (filters.priceMax !== null && product.priceINR > filters.priceMax)
      ) {
        return false;
      }
      if (
        filters.styles.length > 0 &&
        !product.styles.some((style) => filters.styles.includes(style))
      ) {
        return false;
      }
      if (
        filters.colours.length > 0 &&
        !product.colours.some((colour) => filters.colours.includes(colour))
      ) {
        return false;
      }
      return true;
    });
  }, [baseProducts, filters, isAll, isBestSellers]);

  const isEmptyCatalogue = baseProducts.length === 0;

  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort]);
  const visible = sorted.slice(0, visibleCount);

  const activeCount =
    filters.categories.length +
    filters.subcategories.length +
    filters.occasions.length +
    filters.styles.length +
    filters.colours.length +
    (filters.priceMin !== null || filters.priceMax !== null ? 1 : 0);

  const updateFilters = (next: ProductFilterState) => {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  };

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setVisibleCount(PAGE_SIZE);
  };

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...(isAll || isBestSellers
      ? filters.categories.map((categorySlug) => ({
          key: `cat-${categorySlug}`,
          label:
            CATEGORY_META[categorySlug as MainCategory]?.label ?? categorySlug,
          remove: () =>
            updateFilters({
              ...filters,
              categories: filters.categories.filter((c) => c !== categorySlug),
            }),
        }))
      : []),
    ...filters.subcategories.map((subcategory) => ({
      key: `sub-${subcategory}`,
      label: SUBCATEGORY_LABELS[subcategory] ?? subcategory,
      remove: () =>
        updateFilters({
          ...filters,
          subcategories: filters.subcategories.filter((s) => s !== subcategory),
        }),
    })),
    ...(filters.priceMin !== null || filters.priceMax !== null
      ? [
          {
            key: "price",
            label: `Price: ${formatINR(filters.priceMin ?? priceBounds?.min ?? 0)}–${formatINR(filters.priceMax ?? priceBounds?.max ?? 0)}`,
            remove: () =>
              updateFilters({ ...filters, priceMin: null, priceMax: null }),
          },
        ]
      : []),
    ...filters.styles.map((style) => ({
      key: `style-${style}`,
      label: `Style: ${style}`,
      remove: () =>
        updateFilters({
          ...filters,
          styles: filters.styles.filter((s) => s !== style),
        }),
    })),
    ...filters.colours.map((colour) => ({
      key: `colour-${colour}`,
      label: `Colour: ${colour}`,
      remove: () =>
        updateFilters({
          ...filters,
          colours: filters.colours.filter((c) => c !== colour),
        }),
    })),
    ...filters.occasions.map((occasion) => ({
      key: `occasion-${occasion}`,
      label:
        OCCASION_TIERS[occasion as keyof typeof OCCASION_TIERS] ?? occasion,
      remove: () =>
        updateFilters({
          ...filters,
          occasions: filters.occasions.filter((o) => o !== occasion),
        }),
    })),
  ];

  const filtersPanel = (
    <ProductFilters
      filters={filters}
      onChange={updateFilters}
      onClearAll={clearAll}
      showCategory={isAll || isBestSellers}
      categoryOptions={CATEGORY_SLUGS.map((s) => ({
        slug: s,
        label: CATEGORY_META[s].label,
      }))}
      subcategoryOptions={
        isBestSellers
          ? CATEGORY_SLUGS.flatMap(
              (s) => CATEGORY_META[s].subcategories,
            ).filter((sub) =>
              baseProducts.some((p) => p.subcategory === sub.slug),
            )
          : isAll
            ? []
            : CATEGORY_META[slug].subcategories
      }
      occasionOptions={
        isAll || isBestSellers
          ? Object.entries(OCCASION_TIERS)
              .filter(([value]) =>
                baseProducts.some((p) => p.occasionTier === value),
              )
              .map(([value, label]) => ({
                value,
                label,
              }))
          : []
      }
      styleOptions={styleOptions}
      colourOptions={colourOptions}
      priceBounds={priceBounds}
      activeCount={activeCount}
    />
  );

  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 pt-8 pb-16 sm:px-8 lg:px-12 lg:pt-10 lg:pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.08em] text-bronze uppercase">
          <li>
            <Link
              href={ROUTES.home}
              className="transition-colors hover:text-espresso"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3" />
          </li>
          <li>
            <Link
              href="/collections/all"
              className="transition-colors hover:text-espresso"
            >
              Jewellery
            </Link>
          </li>
          {!isAll && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li aria-current="page" className="font-medium text-espresso">
                {meta.label}
              </li>
            </>
          )}
        </ol>
      </nav>

      {/* Category introduction */}
      <header
        className={cn(
          "mt-6 max-w-[620px]",
          isBestSellers && "mx-auto mt-8 max-w-[640px] text-center",
        )}
      >
        {isBestSellers && (
          <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
            {BEST_SELLERS_META.eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-display text-[44px] leading-[1.05] text-espresso lg:text-[54px]">
          {meta.heading}
        </h1>
        <p className="mt-3 text-[13.5px] leading-[1.8] text-espresso/75">
          {meta.description}
        </p>
        <p className="mt-3 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
          Showing {filtered.length}{" "}
          {filtered.length === 1 ? "product" : "products"}
        </p>
      </header>

      <div
        className={cn(
          "mt-9 grid items-start gap-10",
          !isEmptyCatalogue && "lg:grid-cols-[250px_1fr] xl:gap-12",
        )}
      >
        {/* Desktop sidebar */}
        {!isEmptyCatalogue && (
          <aside className="sticky top-40 hidden lg:block">
            {filtersPanel}
          </aside>
        )}

        <div>
          {isEmptyCatalogue ? (
            <div className="rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-16 text-center">
              <p className="font-display text-3xl text-espresso">
                {isBestSellers
                  ? "Nothing Here Just Yet."
                  : `${meta.label}, coming soon.`}
              </p>
              <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-espresso/75">
                {isBestSellers
                  ? "Our Best Sellers are being curated. Explore the complete collection to discover something you love."
                  : `Standalone ${meta.label.toLowerCase()} are not part of the launch catalogue yet — our festive necklace sets include matching earrings. Explore the complete collection in the meantime.`}
              </p>
              <Link
                href="/collections/all"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
              >
                Explore All Jewellery
              </Link>
            </div>
          ) : (
            <>
              {isBestSellers && (
                <div className="mb-8">
                  <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
                    The Most Loved Pieces
                  </p>
                  <p className="mt-2 font-display text-[22px] text-espresso/80 italic">
                    Explore jewellery worth coming back to.
                  </p>
                </div>
              )}

              {/* Toolbar */}
              <div className="sticky top-16 z-30 -mx-2 flex flex-wrap items-center justify-between gap-3 border-b border-champagne/60 bg-ivory/90 px-2 pt-3 pb-4 backdrop-blur-md md:top-[108px] lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:backdrop-blur-none">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    aria-haspopup="dialog"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-champagne bg-ivory px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors hover:border-satin-gold lg:hidden"
                  >
                    <SlidersHorizontal
                      className="size-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    Filter
                    {activeCount > 0 && (
                      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-espresso px-1 text-[9px] text-ivory">
                        {activeCount}
                      </span>
                    )}
                  </button>
                  {chips.map((chip) => (
                    <span
                      key={chip.key}
                      className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3 py-1.5 text-[11px] font-medium text-espresso"
                    >
                      {chip.label}
                      <button
                        type="button"
                        onClick={chip.remove}
                        aria-label={`Remove filter ${chip.label}`}
                        className="cursor-pointer text-bronze transition-colors hover:text-espresso"
                      >
                        <X
                          className="size-3.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    </span>
                  ))}
                  {chips.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="cursor-pointer text-[11px] font-medium tracking-[0.08em] text-bronze uppercase underline-offset-4 transition-colors hover:text-espresso hover:underline"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <label className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase">
                  Sort by
                  <select
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value as SortKey);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="cursor-pointer rounded-full border border-champagne bg-ivory px-4 py-2 text-[12px] font-medium tracking-normal text-espresso normal-case transition-colors focus:border-satin-gold"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {isBestSellers && option.value === "recommended"
                          ? "Featured"
                          : option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Grid / empty state */}
              {visible.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-16 text-center">
                  <p className="font-display text-2xl text-espresso">
                    No jewellery found.
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-espresso/75">
                    Try adjusting or clearing your filters to discover more
                    beautiful pieces.
                  </p>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-espresso px-6 py-3 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <>
                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
                    {visible.map((product) => (
                      <li key={product.id} className="h-full">
                        <ProductCard product={product} />
                      </li>
                    ))}
                  </ul>
                  {visibleCount < sorted.length && (
                    <div className="mt-12 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((count) => count + PAGE_SIZE)
                        }
                        className="inline-flex cursor-pointer items-center justify-center rounded-full bg-espresso px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
                      >
                        Load More
                      </button>
                      <p className="mt-3 text-[11px] text-bronze">
                        Showing {visible.length} of {sorted.length} products
                      </p>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <DialogPrimitive.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-espresso/40 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
          <DialogPrimitive.Content
            data-lenis-prevent
            aria-describedby={undefined}
            className="fixed inset-y-0 right-0 z-50 flex w-[min(360px,92vw)] flex-col bg-ivory shadow-[-24px_0_48px_-24px_rgba(48,42,37,0.35)] data-[state=closed]:animate-drawer-out-right data-[state=open]:animate-drawer-in-right"
          >
            <div className="flex items-center justify-between border-b border-champagne/60 px-6 py-5">
              <DialogPrimitive.Title className="text-[11px] font-semibold tracking-[0.18em] text-espresso uppercase">
                Filter
              </DialogPrimitive.Title>
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  aria-label="Close filters"
                  className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors hover:text-bronze"
                >
                  <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </DialogPrimitive.Close>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-2">
              {filtersPanel}
            </div>
            <div className="flex gap-3 border-t border-champagne/60 p-4">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 cursor-pointer rounded-full border border-espresso px-4 py-3 text-[11px] font-semibold tracking-[0.12em] text-espresso uppercase transition-colors hover:bg-beige"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 cursor-pointer rounded-full bg-espresso px-4 py-3 text-[11px] font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-bronze"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
