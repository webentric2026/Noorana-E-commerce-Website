import type { Metadata } from "next";
import { ShippingStep } from "@/components/checkout/ShippingStep";

export const metadata: Metadata = {
  title: { absolute: "Shipping | House of Nooranaa" },
  description: "Guest checkout — choose your shipping method.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/shipping" },
};

export default function CheckoutShippingPage() {
  return <ShippingStep />;
}
