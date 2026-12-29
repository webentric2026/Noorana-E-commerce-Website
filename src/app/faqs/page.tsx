import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "FAQs" };

export default function FaqsPage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Frequently Asked Questions">
      <EmptyState>
        <p>Our FAQs are being prepared and will be published here soon.</p>
        <p className="text-sm text-bronze">
          For help with orders and queries in the meantime, contact us at
          hello@nooranaa.com or 93157 03428 — we&apos;re happy to help.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
