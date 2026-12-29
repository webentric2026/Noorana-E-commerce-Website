"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRIMARY_NAVIGATION, type NavItem } from "@/lib/navigation";
import { MegaMenu } from "./MegaMenu";

const linkClass =
  "group relative inline-flex items-center gap-1 py-2 text-[11px] font-medium tracking-[0.06em] text-espresso uppercase transition-colors duration-200 hover:text-bronze";

function isItemActive(item: NavItem, pathname: string): boolean {
  if (item.children) {
    return item.children.some((child) => child.href === pathname);
  }
  if (item.href === "/shop") return pathname.startsWith("/shop");
  if (item.href === "/collections") return pathname.startsWith("/collections");
  if (item.href === "/collections/zodiac")
    return pathname === "/collections/zodiac";
  return pathname === item.href;
}

/**
 * Layer 3 — centred primary navigation row. Items with children open a
 * mega menu / dropdown on hover, focus or click; Escape closes it.
 */
export function PrimaryNavigation({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const openItem = PRIMARY_NAVIGATION.find(
    (item) => item.label === openMenu && item.children,
  );

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="relative hidden md:block"
      onMouseLeave={() => setOpenMenu(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setOpenMenu(null);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenMenu(null);
      }}
    >
      <ul
        className={cn(
          "mx-auto flex max-w-[1280px] items-center justify-center px-6 transition-[height,gap] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:px-10",
          compact ? "h-[38px] gap-6 lg:gap-7" : "h-[52px] gap-7 lg:gap-9",
        )}
      >
        {PRIMARY_NAVIGATION.map((item) => {
          const active = isItemActive(item, pathname);
          const expanded = openMenu === item.label;
          const underline = (
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 -bottom-0.5 h-px origin-center bg-satin-gold transition-transform duration-200",
                active || expanded
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100",
              )}
            />
          );

          return (
            <li
              key={item.label}
              className="flex items-center"
              onMouseEnter={() =>
                setOpenMenu(item.children ? item.label : null)
              }
            >
              {item.children ? (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(expanded ? null : item.label)}
                  onFocus={() => setOpenMenu(item.label)}
                  className={cn(
                    linkClass,
                    "cursor-pointer",
                    active && "text-bronze",
                  )}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-3 text-bronze transition-transform duration-200",
                      expanded && "rotate-180",
                    )}
                  />
                  {underline}
                </button>
              ) : (
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(linkClass, active && "text-bronze")}
                >
                  {item.label}
                  {underline}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      {openItem?.children && (
        <MegaMenu
          items={openItem.children}
          variant={openItem.menuVariant ?? "dropdown"}
        />
      )}
    </nav>
  );
}
