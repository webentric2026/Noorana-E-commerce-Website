import { redirect } from "next/navigation";

/** Legacy route — Best Sellers now lives with the other collections. */
export default function LegacyBestSellersPage() {
  redirect("/collections/best-sellers");
}
