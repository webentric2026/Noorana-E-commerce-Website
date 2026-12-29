import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "New Arrivals" };

export default function NewArrivalsPage() {
  return (
    <SimplePage eyebrow="Shop" title="New Arrivals">
      <EmptyState>
        <p>No new arrivals are available to view yet.</p>
        <p className="text-sm text-bronze">
          The latest pieces will appear here once they are added to the
          collection.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
