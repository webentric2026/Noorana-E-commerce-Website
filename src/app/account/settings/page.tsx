import type { Metadata } from "next";
import { SettingsPageContent } from "@/components/account/ProfileSettings";

export const metadata: Metadata = {
  title: { absolute: "Account Settings | House of Nooranaa" },
  description: "House of Nooranaa account settings and security.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/settings" },
};

export default function AccountSettingsPage() {
  return <SettingsPageContent />;
}
