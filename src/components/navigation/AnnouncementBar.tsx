import Link from "next/link";
import { ANNOUNCEMENT } from "@/lib/navigation";

/**
 * Layer 1 — slim announcement strip. Sits above the sticky header, so it
 * scrolls out of view on scroll. The whole strip is one link.
 */
export function AnnouncementBar() {
  return (
    <Link
      href={ANNOUNCEMENT.href}
      className="flex min-h-7 items-center justify-center bg-bronze px-4 py-1.5 text-center text-[10px] leading-tight font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-200 hover:bg-[#6d5b44] sm:h-8 sm:py-0 sm:text-[10.5px] sm:whitespace-nowrap"
    >
      {ANNOUNCEMENT.text}
    </Link>
  );
}
