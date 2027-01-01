import type { Metadata } from "next";
import { ShoppingBagContent } from "@/components/checkout/ShoppingBagContent";

export const metadata: Metadata = {
  title: { absolute: "Shopping Bag | House of Nooranaa" },
  description: "Review your House of Nooranaa shopping bag.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return <ShoppingBagContent />;
}
