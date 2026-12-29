import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Jewellery Care Guide" };

export default function JewelleryCarePage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Jewellery Care Guide">
      <EmptyState>
        <p>
          Our jewellery care guide is being prepared and will be published here
          soon.
        </p>
        <p className="text-sm text-bronze">
          For care questions about a specific piece in the meantime, contact us
          at hello@nooranaa.com or 93157 03428.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
