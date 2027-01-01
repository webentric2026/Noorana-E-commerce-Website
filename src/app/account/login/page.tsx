import { redirect } from "next/navigation";

/**
 * Legacy route: accounts now live at /login. Preserves a safe
 * internal ?next= destination when present.
 */
export default async function LegacyLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const sp = await searchParams;
  const rawNext = Array.isArray(sp.next) ? sp.next[0] : sp.next;
  const safeNext =
    rawNext &&
    rawNext.startsWith("/") &&
    !rawNext.startsWith("//") &&
    !rawNext.startsWith("/\\")
      ? rawNext
      : null;
  redirect(safeNext ? `/login?next=${encodeURIComponent(safeNext)}` : "/login");
}
