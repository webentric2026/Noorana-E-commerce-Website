import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SimplePage } from "@/components/SimplePage";
import { COLLECTIONS, ZODIAC_COLLECTION } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated collections by House of Nooranaa.",
};

export default function CollectionsPage() {
  const all = [...COLLECTIONS, ZODIAC_COLLECTION];

  return (
    <SimplePage title="Collections" eyebrow="House of Nooranaa">
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {all.map((collection) => (
          <li key={collection.slug}>
            <Link
              href={collection.href}
              className="group flex h-full items-center justify-between rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-7 transition-colors duration-200 hover:border-satin-gold"
            >
              <span className="font-display text-2xl text-espresso transition-colors duration-200 group-hover:text-bronze">
                {collection.label}
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-bronze transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </SimplePage>
  );
}
