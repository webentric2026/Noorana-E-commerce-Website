"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Search, ShoppingBag, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/navigation";
import { useAccountSession } from "@/components/account/useAccountSession";
import { cartCount, useShopStore } from "@/stores/useShopStore";

const iconButtonClass =
  "relative inline-flex size-9 items-center justify-center rounded-full text-espresso transition-colors duration-200 hover:text-bronze lg:size-10";
const iconClass = "size-[17px]";

function CountBadge({ count, label }: { count: number; label: string }) {
  if (count === 0) return null;
  return (
    <span
      aria-label={label}
      className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze px-1 text-[9px] leading-none font-medium text-ivory"
    >
      {count}
    </span>
  );
}

interface HeaderActionsProps {
  /** When true (compact scrolled header), the search field is removed
   *  and this icon toggle replaces it at every width. */
  compact?: boolean;
  /** Search toggle handler (opens the full-width search panel). */
  onSearchToggle?: () => void;
  searchOpen?: boolean;
}

/**
 * Right section of the main header: search toggle (below desktop), account,
 * wishlist and shopping bag. Badge counts are client-only (persisted shop
 * state) and rendered after mount to avoid hydration mismatch.
 */
export function HeaderActions({
  compact = false,
  onSearchToggle,
  searchOpen,
}: HeaderActionsProps) {
  const cartItems = useShopStore((s) => s.cartItems);
  const wishlistCount = useShopStore((s) => s.wishlistIds.length);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  // false during SSR/first paint, true after hydration (persisted counts
  // are client-only, so badges must not render on the server).
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const itemsInCart = mounted ? cartCount(cartItems) : 0;
  const savedCount = mounted ? wishlistCount : 0;

  // Auth-aware account link: signed-in customers go to their account
  // page (initial avatar); guests go to sign-in with the current page
  // preserved as the post-login destination.
  const pathname = usePathname();
  const { user: sessionUser } = useAccountSession();
  const accountEmail = sessionUser?.email ?? null;

  const postLoginPath =
    pathname &&
    pathname !== "/" &&
    !pathname.startsWith("/login") &&
    !pathname.startsWith("/signup") &&
    !pathname.startsWith("/auth/")
      ? pathname
      : null;
  const accountHref = accountEmail
    ? ROUTES.account
    : postLoginPath
      ? `${ROUTES.login}?next=${encodeURIComponent(postLoginPath)}`
      : ROUTES.login;

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      <button
        type="button"
        onClick={onSearchToggle}
        aria-label="Search"
        aria-expanded={searchOpen}
        aria-controls="mobile-search-panel"
        className={cn(
          iconButtonClass,
          "overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          compact
            ? "scale-100 opacity-100"
            : "md:pointer-events-none md:w-0 md:scale-90 md:opacity-0",
        )}
      >
        <Search className={iconClass} strokeWidth={1.5} aria-hidden="true" />
      </button>

      {/* On mobile, account/wishlist live in the menu drawer (§7). */}
      <Link
        href={accountHref}
        aria-label={accountEmail ? "Account" : "Sign in"}
        className={cn(iconButtonClass, "hidden md:inline-flex")}
      >
        {mounted && accountEmail ? (
          <span
            aria-hidden="true"
            className="flex size-6 items-center justify-center rounded-full bg-espresso text-[11px] font-semibold text-ivory uppercase"
          >
            {accountEmail.charAt(0)}
          </span>
        ) : (
          <UserRound
            className={iconClass}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        )}
      </Link>

      <Link
        href={ROUTES.wishlist}
        aria-label="Wishlist"
        className={cn(iconButtonClass, "hidden md:inline-flex")}
      >
        <Heart
          className={iconClass}
          strokeWidth={1.5}
          fill={savedCount > 0 ? "currentColor" : "none"}
          aria-hidden="true"
        />
        <CountBadge count={savedCount} label={`${savedCount} saved items`} />
      </Link>

      <button
        type="button"
        onClick={() => setCartOpen(true)}
        aria-label={
          itemsInCart > 0
            ? `Shopping bag, ${itemsInCart} items`
            : "Shopping bag"
        }
        className={iconButtonClass}
      >
        <ShoppingBag
          className={iconClass}
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <CountBadge count={itemsInCart} label={`${itemsInCart} items in bag`} />
      </button>
    </div>
  );
}
