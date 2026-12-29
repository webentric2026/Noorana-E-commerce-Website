import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <SimplePage eyebrow="Information" title="Disclaimer">
      <EmptyState>
        <p>
          Our Disclaimer is being prepared and will be published here shortly.
        </p>
        <p className="text-sm text-bronze">
          For questions in the meantime, contact us at hello@nooranaa.com.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
