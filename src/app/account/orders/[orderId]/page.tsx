import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderDetail } from "@/components/account/OrderDetail";

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { orderId } = await params;
  return {
    title: { absolute: `Order ${orderId} | House of Nooranaa` },
    description: "Your House of Nooranaa order details.",
    robots: { index: false, follow: false },
  };
}

export default async function AccountOrderDetailPage({ params }: PageProps) {
  const { orderId } = await params;
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-6 lg:px-10">
          <p className="text-[13px] text-bronze">Loading your order…</p>
        </div>
      }
    >
      <OrderDetail orderId={orderId} />
    </Suspense>
  );
}
