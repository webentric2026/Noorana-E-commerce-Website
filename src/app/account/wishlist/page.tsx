import type { Metadata } from "next";
import { AccountWishlist } from "@/components/account/AccountWishlist";

export const metadata: Metadata = {
  title: { absolute: "My Wishlist | House of Nooranaa" },
  description: "Your saved House of Nooranaa pieces.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account/wishlist" },
};

export default function AccountWishlistPage() {
  return <AccountWishlist />;
}
