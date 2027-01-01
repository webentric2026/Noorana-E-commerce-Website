import type { Metadata } from "next";
import { OrdersList } from "@/components/account/OrdersList";

export const metadata: Metadata = {
  title: { absolute: "My Orders | House of Nooranaa" },
  description: "Your House of Nooranaa order history.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/orders" },
};

export default function AccountOrdersPage() {
  return <OrdersList />;
}
