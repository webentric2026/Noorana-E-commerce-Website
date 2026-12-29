import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <SimplePage eyebrow="Information" title="Terms & Conditions">
      <EmptyState>
        <p>
          Our Terms & Conditions are being finalised and will be published here
          shortly.
        </p>
        <p className="text-sm text-bronze">
          For questions in the meantime, contact us at hello@nooranaa.com.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
