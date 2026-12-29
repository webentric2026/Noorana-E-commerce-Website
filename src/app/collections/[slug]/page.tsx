import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SimplePage, EmptyState } from "@/components/SimplePage";
import { CategoryListing } from "@/components/products/CategoryListing";
import {
  ALL_PRODUCTS_META,
  CATEGORY_META,
  CATEGORY_SLUGS,
  type ProductCategory,
} from "@/data/products";
import { COLLECTION_BY_SLUG } from "@/lib/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    ...[...COLLECTION_BY_SLUG.keys()].map((slug) => ({ slug })),
    ...CATEGORY_SLUGS.map((slug) => ({ slug })),
    { slug: "all" },
  ];
}

function isCategorySlug(slug: string): slug is ProductCategory {
  return (CATEGORY_SLUGS as string[]).includes(slug);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "all") {
    return {
      title: { absolute: ALL_PRODUCTS_META.seoTitle },
      description: ALL_PRODUCTS_META.seoDescription,
      alternates: { canonical: "/collections/all" },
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

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "all" || isCategorySlug(slug)) {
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
        <CategoryListing slug={slug as ProductCategory | "all"} />
      </>
    );
  }

  const collection = COLLECTION_BY_SLUG.get(slug);
  if (!collection) notFound();

  return (
    <SimplePage title={collection.label} eyebrow="Collection">
      <EmptyState>
        <p>No pieces are available to view in this collection yet.</p>
        <p className="text-sm text-bronze">
          Products will appear here once this collection is populated.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
