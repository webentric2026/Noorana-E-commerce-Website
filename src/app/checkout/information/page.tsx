import type { Metadata } from "next";
import { InformationStep } from "@/components/checkout/InformationStep";

export const metadata: Metadata = {
  title: { absolute: "Checkout Information | House of Nooranaa" },
  description: "Guest checkout — contact and delivery information.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/information" },
};

export default function CheckoutInformationPage() {
  return <InformationStep />;
}
