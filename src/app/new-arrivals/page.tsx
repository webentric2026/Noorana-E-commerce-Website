import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest pieces from House of Nooranaa.",
};

export default function NewArrivalsPage() {
  // Demo arrangement: the newest catalogue pieces (no confirmed
  // arrival dates exist yet, so this is a curated demo selection).
  const arrivals = [...PRODUCTS]
    .filter((p) => p.mainCategory === "necklaces")
    .slice(0, 4);

  return (
    <SimplePage
      eyebrow="Shop"
      title="New Arrivals"
      description="The latest pieces to join the House of Nooranaa collection — shown here as a demo arrangement until confirmed arrival dates are published."
    >
      <p
        role="note"
        className="mt-8 max-w-[760px] rounded-md border border-dashed border-bronze/50 bg-beige/40 px-5 py-4 text-[12.5px] leading-relaxed text-bronze"
      >
        <span className="font-semibold tracking-[0.08em] uppercase">
          Demo arrangement&nbsp;
        </span>
        This selection is placeholder merchandising for frontend testing and
        will be replaced once confirmed new-arrival dates are available.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
        {arrivals.map((product) => (
          <li key={product.id} className="h-full">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      <p className="mt-12 text-center">
        <Link
          href="/collections/all"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
        >
          Explore All Jewellery
        </Link>
      </p>
    </SimplePage>
  );
}
