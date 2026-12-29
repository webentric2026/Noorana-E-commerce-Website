import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Returns & Refunds" };

export default function ReturnsPage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Returns & Refunds">
      <EmptyState>
        <p>
          Our returns and refunds information is being prepared and will be
          published here soon.
        </p>
        <p className="text-sm text-bronze">
          For help with a return or refund in the meantime, contact us at
          hello@nooranaa.com or 93157 03428.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
