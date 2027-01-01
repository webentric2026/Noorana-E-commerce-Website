import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SimplePage, EmptyState } from "@/components/SimplePage";
import { CategoryListing } from "@/components/products/CategoryListing";
import { FestiveWeddingWear } from "@/components/collections/FestiveWeddingWear";
import {
  TierCollectionPage,
  type TierCollectionSlug,
} from "@/components/collections/TierCollectionPage";
import {
  ALL_PRODUCTS_META,
  BEST_SELLERS_META,
  CATEGORY_META,
  CATEGORY_SLUGS,
  getBestSellers,
  type MainCategory,
} from "@/data/products";
import { COLLECTION_BY_SLUG } from "@/lib/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subcategory?: string | string[] }>;
}

export function generateStaticParams() {
  return [
    ...[...COLLECTION_BY_SLUG.keys()].map((slug) => ({ slug })),
    ...CATEGORY_SLUGS.map((slug) => ({ slug })),
    { slug: "all" },
    { slug: "best-sellers" },
    { slug: "festive-wedding-wear" },
  ];
}

function isCategorySlug(slug: string): slug is MainCategory {
  return (CATEGORY_SLUGS as string[]).includes(slug);
}

const TIER_META: Record<
  TierCollectionSlug,
  { title: string; description: string }
> = {
  festive: {
    title: "Festive Jewellery | House of Nooranaa",
    description:
      "Discover festive jewellery at House of Nooranaa — light to statement pieces for festivals, family functions and special occasions.",
  },
  wedding: {
    title: "Wedding Jewellery | House of Nooranaa",
    description:
      "Discover wedding guest and bridesmaid jewellery at House of Nooranaa, from festive favourites to elevated semi-bridal pieces.",
  },
  "semi-bridal-bridesmaid": {
    title: "Semi-Bridal & Bridesmaid Jewellery | House of Nooranaa",
    description:
      "Explore semi-bridal and bridesmaid jewellery at House of Nooranaa for engagements, pre-wedding functions and wedding celebrations.",
  },
  bridal: {
    title: "Bridal Jewellery | House of Nooranaa",
    description:
      "Discover the Bridal Exclusive elephant choker set with maang tikka at House of Nooranaa, crafted for the bride's most special moments.",
  },
};

function isTierSlug(slug: string): slug is TierCollectionSlug {
  return slug in TIER_META;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "festive-wedding-wear") {
    return {
      title: {
        absolute: "Festive & Bridal Jewellery Collection | House of Nooranaa",
      },
      description:
        "Discover festive, semi-bridal and bridal jewellery at House of Nooranaa, featuring distinctive Indian designs for special occasions.",
      alternates: { canonical: "/collections/festive-wedding-wear" },
    };
  }
  if (isTierSlug(slug)) {
    const tier = TIER_META[slug];
    return {
      title: { absolute: tier.title },
      description: tier.description,
      alternates: { canonical: `/collections/${slug}` },
    };
  }
  if (slug === "all") {
    return {
      title: { absolute: ALL_PRODUCTS_META.seoTitle },
      description: ALL_PRODUCTS_META.seoDescription,
      alternates: { canonical: "/collections/all" },
    };
  }
  if (slug === "best-sellers") {
    return {
      title: { absolute: BEST_SELLERS_META.seoTitle },
      description: BEST_SELLERS_META.seoDescription,
      alternates: { canonical: "/collections/best-sellers" },
    };
  }
  if (isCategorySlug(slug)) {
    const meta = CATEGORY_META[slug];
    return {
      title: { absolute: meta.seoTitle },
      description: meta.seoDescription,
      alternates: { canonical: `/collections/${slug}` },
    };
  }

  const collection = COLLECTION_BY_SLUG.get(slug);
  return { title: collection?.label ?? "Collection" };
}

async function CollectionContent({ params, searchParams }: PageProps) {
  const { slug } = await params;

  if (slug === "festive-wedding-wear") {
    return <FestiveWeddingWear />;
  }

  if (isTierSlug(slug)) {
    return <TierCollectionPage slug={slug} />;
  }

  if (slug === "best-sellers") {
    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Jewellery",
          item: "/collections/all",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Best Sellers",
          item: "/collections/best-sellers",
        },
      ],
    };
    const itemListJsonLd = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Best Sellers",
      itemListElement: getBestSellers().map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: `/products/${product.slug}`,
      })),
    };
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
        <CategoryListing slug="best-sellers" />
        <div className="mx-auto w-full max-w-[640px] px-5 pb-16 text-center sm:px-8 lg:pb-20">
          <div className="border-t border-champagne/60 pt-10">
            <p className="font-display text-[26px] text-espresso italic">
              Every favourite tells a story.
            </p>
            <p className="mt-2 text-[13px] text-espresso/75">
              Find the pieces that feel like you.
            </p>
            <p className="mt-4 text-[10px] font-medium tracking-[0.24em] text-bronze uppercase">
              House of Nooranaa · Khud Ki Pehchaan
            </p>
          </div>
        </div>
      </>
    );
  }

  if (slug === "all" || isCategorySlug(slug)) {
    const sp = (await searchParams) ?? {};
    const rawSubcategory = Array.isArray(sp.subcategory)
      ? sp.subcategory[0]
      : sp.subcategory;
    const validSubcategories = isCategorySlug(slug)
      ? CATEGORY_META[slug].subcategories.map((s) => s.slug)
      : [];
    const initialSubcategory =
      rawSubcategory && validSubcategories.includes(rawSubcategory)
        ? rawSubcategory
        : undefined;

    const isAll = slug === "all";
    const meta = isAll ? ALL_PRODUCTS_META : CATEGORY_META[slug];
    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Jewellery",
          item: "/collections/all",
        },
        ...(isAll
          ? []
          : [
              {
                "@type": "ListItem",
                position: 3,
                name: meta.label,
                item: `/collections/${slug}`,
              },
            ]),
      ],
    };
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <CategoryListing
          slug={slug as MainCategory | "all"}
          initialSubcategory={initialSubcategory}
        />
      </>
    );
  }

  const collection = COLLECTION_BY_SLUG.get(slug);
  if (!collection) notFound();

  return (
    <SimplePage title={collection.label} eyebrow="Collection">
      <EmptyState>
        <p>
          This {collection.label} is being curated and will appear here soon.
        </p>
        <p className="text-sm text-bronze">
          Demo information: collections are introduced gradually as new pieces
          join the House of Nooranaa catalogue. In the meantime, explore the
          complete collection below.
        </p>
        <p className="pt-2">
          <Link
            href="/collections/all"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Explore All Jewellery
          </Link>
        </p>
      </EmptyState>
    </SimplePage>
  );
}

// Cache Components requires runtime data (searchParams) behind Suspense.
export default function CollectionPage(props: PageProps) {
  return (
    <Suspense
      fallback={
        <SimplePage eyebrow="Collection" title="Collection">
          <EmptyState>
            <p>Loading…</p>
          </EmptyState>
        </SimplePage>
      }
    >
      <CollectionContent {...props} />
    </Suspense>
  );
}
