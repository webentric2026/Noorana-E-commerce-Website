import type { Metadata } from "next";
import { SimplePage, EmptyState } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Payment Information" };

export default function PaymentInformationPage() {
  return (
    <SimplePage eyebrow="Customer Care" title="Payment Information">
      <EmptyState>
        <p>
          Payment information will be published here once online checkout is
          available.
        </p>
        <p className="text-sm text-bronze">
          For questions about payment in the meantime, contact us at
          hello@nooranaa.com or 93157 03428.
        </p>
      </EmptyState>
    </SimplePage>
  );
}
