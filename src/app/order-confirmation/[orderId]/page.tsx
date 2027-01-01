import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { orderId } = await params;
  return {
    title: { absolute: `Order ${orderId} | House of Nooranaa` },
    description: "Your House of Nooranaa order confirmation.",
    robots: { index: false, follow: false },
  };
}

export default async function OrderConfirmationPage({ params }: PageProps) {
  const { orderId } = await params;
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[900px] px-5 py-16 sm:px-6 lg:px-10">
          <p className="text-[13px] text-bronze">Loading your order…</p>
        </div>
      }
    >
      <OrderConfirmation orderId={orderId} />
    </Suspense>
  );
}
