import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "All Jewellery",
  description: "Browse all jewellery by House of Nooranaa.",
};

export default function ShopPage() {
  return (
    <SimplePage title="All Jewellery" eyebrow="Shop">
      <EmptyState>
        <p>No products are available to view yet.</p>
        <p className="text-sm text-bronze">
          Products will appear here once the catalogue is added.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
