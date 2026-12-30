import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import type { CategoryGroup, NavChild } from "@/lib/navigation";

interface MegaMenuProps {
  items?: NavChild[];
  groups?: CategoryGroup[];
  variant: "mega" | "dropdown";
  /** Centre position (px, relative to the nav) supplied by
   *  PrimaryNavigation so the panel hangs under its trigger button. */
  style?: CSSProperties;
}

/**
 * Desktop dropdown panel rendered under the primary navigation row.
 * Opens with a fade + 4px rise (200ms); colour and type stay in the
 * ivory/espresso system with a single hairline champagne border.
 */
export function MegaMenu({ items, groups, variant, style }: MegaMenuProps) {
  const pathname = usePathname();

  const linkClass =
    "block text-[12.5px] tracking-[0.02em] text-espresso transition-colors duration-200 hover:text-bronze";

  const allCollectionsItem = (items ?? []).find(
    (item) => item.href === "/collections/festive-wedding-wear",
  );
  const dropdownItems = (items ?? []).filter(
    (item) => item.href !== "/collections/festive-wedding-wear",
  );

  return (
    <div
      style={style}
      className={cn(
        "absolute top-full left-1/2 z-50 -translate-x-1/2 animate-menu-in border border-champagne/70 bg-ivory shadow-[0_24px_48px_-28px_rgba(48,42,37,0.35)]",
        variant === "mega"
          ? groups
            ? "w-[min(760px,94vw)] rounded-b-2xl"
            : "w-[min(600px,92vw)] rounded-b-2xl"
          : "w-64 rounded-b-xl",
      )}
    >
      {variant === "mega" && groups ? (
        <>
          <div className="grid grid-cols-3 items-start gap-x-10 px-10 pt-7 pb-6">
            {groups.map((group) => (
              <div key={group.href}>
                <Link
                  href={group.href}
                  aria-current={pathname === group.href ? "page" : undefined}
                  className={cn(
                    linkClass,
                    "text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase",
                    pathname === group.href && "text-bronze",
                  )}
                >
                  {group.label}
                </Link>
                <ul className="mt-2.5">
                  {group.subcategories.map((sub) => (
                    <li key={sub.href + sub.label}>
                      <Link
                        href={sub.href}
                        aria-current={
                          pathname === sub.href.split("?")[0] &&
                          typeof window !== "undefined" &&
                          window.location.search.includes(
                            sub.href.split("?")[1] ?? "",
                          )
                            ? "page"
                            : undefined
                        }
                        className={cn(linkClass, "py-2 whitespace-nowrap")}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Prominent All Products entry */}
          <div className="mx-10 mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-champagne/70 pt-5">
            <div>
              <Link
                href="/collections/all"
                aria-current={
                  pathname === "/collections/all" ? "page" : undefined
                }
                className={cn(
                  "font-display text-[24px] leading-none text-espresso transition-colors duration-200 hover:text-bronze",
                  pathname === "/collections/all" && "text-bronze",
                )}
              >
                All Products
              </Link>
              <p className="mt-1.5 text-[12px] text-espresso/70">
                Necklaces, earrings and nose jewellery · {PRODUCTS.length}{" "}
                pieces
              </p>
            </div>
            <Link
              href="/collections/all"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-[10px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
            >
              Shop All Products
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </>
      ) : variant === "mega" ? (
        <ul className="grid grid-cols-3 gap-x-8 gap-y-1 px-9 py-6">
          {(items ?? []).map((item) => (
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
        <>
          <ul className="px-6 pt-3 pb-1">
            {dropdownItems.map((item) => (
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

          {/* Prominent All Collections entry (Collections dropdown) */}
          {allCollectionsItem && (
            <div className="border-t border-champagne/70 px-6 pt-4 pb-5">
              <Link
                href={allCollectionsItem.href}
                aria-current={
                  pathname === allCollectionsItem.href ? "page" : undefined
                }
                className="flex w-full items-center justify-center rounded-full bg-espresso px-6 py-3 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
              >
                {allCollectionsItem.label}
              </Link>
              <p className="mt-2 text-center text-[11px] text-espresso/60">
                Festive · Wedding · Semi-Bridal · Bridal
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
