import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavChild } from "@/lib/navigation";

interface MegaMenuProps {
  items: NavChild[];
  variant: "mega" | "dropdown";
}

/**
 * Desktop dropdown panel rendered under the primary navigation row.
 * Opens with a fade + 4px rise (200ms); colour and type stay in the
 * ivory/espresso system with a single hairline champagne border.
 */
export function MegaMenu({ items, variant }: MegaMenuProps) {
  const pathname = usePathname();

  const linkClass =
    "block text-[12.5px] tracking-[0.02em] text-espresso transition-colors duration-200 hover:text-bronze";

  return (
    <div
      className={cn(
        "absolute top-full left-1/2 z-50 -translate-x-1/2 animate-menu-in border border-champagne/70 bg-ivory shadow-[0_24px_48px_-28px_rgba(48,42,37,0.35)]",
        variant === "mega"
          ? "w-[min(600px,92vw)] rounded-b-2xl"
          : "w-64 rounded-b-xl",
      )}
    >
      {variant === "mega" ? (
        <ul className="grid grid-cols-3 gap-x-8 gap-y-1 px-9 py-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  linkClass,
                  "py-2",
                  pathname === item.href && "text-bronze",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="px-6 py-3">
          {items.map((item) => (
            <li
              key={item.href}
              className="border-b border-champagne/40 last:border-b-0"
            >
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  linkClass,
                  "py-3",
                  pathname === item.href && "text-bronze",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
