import { redirect } from "next/navigation";

/** Legacy shop entry point — the full catalogue lives at /collections/all. */
export default function ShopPage() {
  redirect("/collections/all");
}
