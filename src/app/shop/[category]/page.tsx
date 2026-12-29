import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SimplePage, EmptyState } from "@/components/SimplePage";
import { CATEGORY_BY_SLUG } from "@/lib/navigation";

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return [...CATEGORY_BY_SLUG.keys()].map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const item = CATEGORY_BY_SLUG.get(category);
  return { title: item?.label ?? "Shop" };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const item = CATEGORY_BY_SLUG.get(category);
  if (!item) notFound();

  return (
    <SimplePage title={item.label} eyebrow="Shop">
      <EmptyState>
        <p>No {item.label.toLowerCase()} are available to view yet.</p>
        <p className="text-sm text-bronze">
          Products will appear here once the catalogue is added.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
