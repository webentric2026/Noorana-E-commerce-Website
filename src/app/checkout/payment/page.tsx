import { Suspense } from "react";
import type { Metadata } from "next";
import { PaymentStep } from "@/components/checkout/PaymentStep";

export const metadata: Metadata = {
  title: { absolute: "Payment | House of Nooranaa" },
  description: "Guest checkout — secure payment.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/payment" },
};

export default function CheckoutPaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-6 lg:px-10">
          <p className="text-[13px] text-bronze">Loading checkout…</p>
        </div>
      }
    >
      <PaymentStep />
    </Suspense>
  );
}
