import type { Metadata } from "next";
import { ProfilePageContent } from "@/components/account/ProfileSettings";

export const metadata: Metadata = {
  title: { absolute: "Personal Information | House of Nooranaa" },
  description: "Manage your House of Nooranaa personal information.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/profile" },
};

export default function AccountProfilePage() {
  return <ProfilePageContent />;
}
