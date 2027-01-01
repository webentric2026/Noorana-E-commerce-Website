import type { Metadata } from "next";
import { AccountOverview } from "@/components/account/AccountOverview";

export const metadata: Metadata = {
  title: { absolute: "My Account | House of Nooranaa" },
  description: "Your House of Nooranaa account dashboard.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return <AccountOverview />;
}
