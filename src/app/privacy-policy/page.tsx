import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <SimplePage eyebrow="Information" title="Privacy Policy">
      <EmptyState>
        <p>
          Our Privacy Policy is being finalised and will be published here
          shortly.
        </p>
        <p className="text-sm text-bronze">
          For privacy questions in the meantime, contact us at
          hello@nooranaa.com.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
