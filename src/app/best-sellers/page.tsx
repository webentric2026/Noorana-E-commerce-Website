import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Best Sellers",
  description: "Best-selling jewellery by House of Nooranaa.",
};

export default function BestSellersPage() {
  return (
    <SimplePage title="Best Sellers" eyebrow="Shop">
      <EmptyState>
        <p>No best sellers are available to view yet.</p>
        <p className="text-sm text-bronze">
          This list will be populated from confirmed sales and merchandising
          once the catalogue is live.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
