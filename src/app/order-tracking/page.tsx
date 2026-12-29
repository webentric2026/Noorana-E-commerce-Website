import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Order Tracking" };

export default function OrderTrackingPage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Order Tracking">
      <EmptyState>
        <p>
          Online order tracking will be available here once orders can be placed
          through the website.
        </p>
        <p className="text-sm text-bronze">
          For an update on your order in the meantime, contact us at
          hello@nooranaa.com or 93157 03428.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
