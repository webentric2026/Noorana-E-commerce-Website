import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_CONTACT } from "@/lib/navigation";

const infoLinkClass =
  "inline-flex items-center gap-1.5 text-xs font-normal whitespace-nowrap text-espresso transition-[color,font-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-bronze";
const infoIconClass =
  "shrink-0 text-espresso transition-[width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Left section of the main header — telephone contact.
 * Values come from SITE_CONTACT (src/lib/navigation.ts), using the
 * official number supplied by the business. Shrinks slightly in the
 * compact scrolled header state.
 */
export function StoreInformation({ compact = false }: { compact?: boolean }) {
  const phoneLabel = SITE_CONTACT.phoneDisplay ?? "Contact Number";
  const phoneHref = SITE_CONTACT.phoneHref ?? SITE_CONTACT.contactHref;
  const linkClass = cn(infoLinkClass, compact && "text-[11px]");
  const iconClass = cn(infoIconClass, compact ? "size-[13px]" : "size-[15px]");

  return (
    <div
      className={cn(
        "hidden items-center md:flex",
        compact ? "gap-3 xl:gap-4" : "gap-4 xl:gap-5",
      )}
    >
      <a href={phoneHref} className={linkClass}>
        <Phone className={iconClass} strokeWidth={1.5} aria-hidden="true" />
        {phoneLabel}
      </a>
    </div>
  );
}
