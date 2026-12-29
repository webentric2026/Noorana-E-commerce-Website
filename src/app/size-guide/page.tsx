import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Size Guide" };

export default function SizeGuidePage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Size Guide">
      <EmptyState>
        <p>Our size guide is being prepared and will be published here soon.</p>
        <p className="text-sm text-bronze">
          For sizing help in the meantime, contact us at hello@nooranaa.com or
          93157 03428 — we&apos;re happy to help.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
