import type { Metadata } from "next";
import { AddressesPage } from "@/components/account/AddressesPage";

export const metadata: Metadata = {
  title: { absolute: "My Addresses | House of Nooranaa" },
  description: "Manage your saved House of Nooranaa delivery addresses.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/addresses" },
};

export default function AccountAddressesPage() {
  return <AddressesPage />;
}
