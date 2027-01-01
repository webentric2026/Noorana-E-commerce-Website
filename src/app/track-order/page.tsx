import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackOrder } from "@/components/checkout/TrackOrder";

export const metadata: Metadata = {
  title: { absolute: "Track Order | House of Nooranaa" },
  description: "Track your House of Nooranaa order without an account.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[900px] px-5 py-16 sm:px-6 lg:px-10">
          <p className="text-[13px] text-bronze">Loading…</p>
        </div>
      }
    >
      <TrackOrder />
    </Suspense>
  );
}
