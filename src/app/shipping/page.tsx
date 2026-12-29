import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Shipping & Delivery" };

export default function ShippingPage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Shipping & Delivery">
      <EmptyState>
        <p>
          Our shipping and delivery information is being prepared and will be
          published here soon.
        </p>
        <p className="text-sm text-bronze">
          For questions about delivery in the meantime, contact us at
          hello@nooranaa.com or 93157 03428.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
