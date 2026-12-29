import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Cancellation Policy" };

export default function CancellationPolicyPage() {
  return (
    <SimplePage eyebrow="Information" title="Cancellation Policy">
      <EmptyState>
        <p>
          Our Cancellation Policy is being finalised and will be published here
          shortly.
        </p>
        <p className="text-sm text-bronze">
          For cancellation questions in the meantime, contact us at
          hello@nooranaa.com.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
