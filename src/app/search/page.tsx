import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage, EmptyState } from "@/components/SimplePage";
import { CATEGORY_META, PRODUCTS, SUBCATEGORY_LABELS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata: Metadata = {
  title: "Search",
  description: "Search jewellery by House of Nooranaa.",
};

interface PageProps {
  searchParams: Promise<{ q?: string | string[] }>;
}

async function SearchResults({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const needle = query.toLowerCase();
  const results = needle
    ? PRODUCTS.filter((product) =>
        [
          product.name,
          CATEGORY_META[product.mainCategory].label,
          SUBCATEGORY_LABELS[product.subcategory] ?? product.subcategory,
          product.description,
          ...product.styles,
          ...product.colours,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      )
    : [];

  if (query && results.length > 0) {
    return (
      <SimplePage
        eyebrow="Search"
        title={`Results for “${query}”`}
        description={`${results.length} ${results.length === 1 ? "product" : "products"} found.`}
      >
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {results.map((product) => (
            <li key={product.id} className="h-full">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </SimplePage>
    );
  }

  return (
    <SimplePage
      eyebrow="Search"
      title={query ? `Results for “${query}”` : "Search"}
      description={
        query ? undefined : "Search by product name to find a piece."
      }
    >
      <EmptyState>
        {query ? (
          <>
            <p>No products match “{query}”.</p>
            <p className="text-sm text-bronze">
              Try a different search, or{" "}
              <Link
                href="/collections/all"
                className="font-medium text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
              >
                browse all jewellery
              </Link>
              .
            </p>
          </>
        ) : (
          <p>Enter a search term in the search bar above to begin.</p>
        )}
      </EmptyState>
    </SimplePage>
  );
}

// Cache Components requires runtime data (searchParams) behind Suspense.
export default function SearchPage({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <SimplePage eyebrow="Search" title="Search">
          <EmptyState>
            <p>Loading search results…</p>
          </EmptyState>
        </SimplePage>
      }
    >
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}
