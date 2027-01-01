"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  Settings,
  UserRound,
} from "lucide-react";
import {
  useAccountSession,
  initialsOf,
} from "@/components/account/useAccountSession";
import { displayNameOf, signOut } from "@/lib/auth";
import { useMounted } from "@/lib/useMounted";
import { cn } from "@/lib/utils";

export type AccountSection =
  "overview" | "orders" | "addresses" | "wishlist" | "profile" | "settings";

const NAV_ITEMS: {
  key: AccountSection;
  label: string;
  href: string;
  Icon: typeof LayoutDashboard;
}[] = [
  {
    key: "overview",
    label: "Overview",
    href: "/account",
    Icon: LayoutDashboard,
  },
  { key: "orders", label: "My Orders", href: "/account/orders", Icon: Package },
  {
    key: "addresses",
    label: "My Addresses",
    href: "/account/addresses",
    Icon: MapPin,
  },
  {
    key: "wishlist",
    label: "My Wishlist",
    href: "/account/wishlist",
    Icon: Heart,
  },
  {
    key: "profile",
    label: "Personal Information",
    href: "/account/profile",
    Icon: UserRound,
  },
  {
    key: "settings",
    label: "Account Settings",
    href: "/account/settings",
    Icon: Settings,
  },
];

const SECTION_PATHS: Record<AccountSection, string> = {
  overview: "/account",
  orders: "/account/orders",
  addresses: "/account/addresses",
  wishlist: "/account/wishlist",
  profile: "/account/profile",
  settings: "/account/settings",
};

/**
 * Authenticated account shell: identity block (initials monogram — no
 * profile photos anywhere) + navigation sidebar on desktop, compact
 * horizontal navigation on mobile. Unconfigured installs show an
 * honest unavailable panel; configured signed-out visitors are sent
 * to /login with their destination preserved.
 */
export function AccountLayout({
  active,
  children,
}: {
  active: AccountSection;
  children: ReactNode;
}) {
  const router = useRouter();
  const mounted = useMounted();
  const { configured, demo, checking, user } = useAccountSession();

  useEffect(() => {
    if ((configured || demo) && !checking && !user) {
      router.replace(
        `/login?next=${encodeURIComponent(SECTION_PATHS[active])}`,
      );
    }
  }, [configured, demo, checking, user, active, router]);

  const handleSignOut = async () => {
    await signOut();
    router.replace("/");
    router.refresh();
  };

  const displayName = user ? displayNameOf(user) : null;
  const initials = displayName ? initialsOf(displayName) : "";

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-6 md:py-12 lg:px-10">
      <div className="grid items-start gap-10 lg:grid-cols-[250px_1fr] lg:gap-12">
        <aside className="min-w-0 lg:sticky lg:top-44">
          <div className="flex items-center gap-3.5 lg:block">
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-espresso font-display text-[17px] tracking-wide text-ivory"
            >
              {initials || <UserRound className="size-5" strokeWidth={1.5} />}
            </span>
            <div className="min-w-0 lg:mt-4">
              <p className="text-[10px] font-medium tracking-[0.2em] text-bronze uppercase">
                Welcome Back
              </p>
              <p className="mt-1 truncate font-display text-[22px] leading-tight text-espresso">
                {displayName ?? "Guest"}
              </p>
              {user?.email && (
                <p className="mt-0.5 truncate text-[12px] text-bronze">
                  {user.email}
                </p>
              )}
            </div>
          </div>

          <nav
            aria-label="Account"
            className="mt-6 flex w-full max-w-full [scrollbar-width:none] gap-1.5 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {NAV_ITEMS.map(({ key, label, href, Icon }) => {
              const isActive = key === active;
              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2.5 text-[12.5px] whitespace-nowrap transition-colors duration-200 lg:rounded-md",
                    isActive
                      ? "bg-beige font-semibold text-espresso"
                      : "text-espresso/75 hover:bg-beige/60 hover:text-espresso",
                  )}
                >
                  <Icon
                    className="size-4 shrink-0 text-bronze"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  {label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleSignOut}
              disabled={!user}
              className="flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2.5 text-[12.5px] whitespace-nowrap text-espresso/75 transition-colors duration-200 hover:bg-beige/60 hover:text-espresso disabled:cursor-not-allowed disabled:opacity-50 lg:mt-6 lg:rounded-md lg:border-t lg:border-champagne/60 lg:pt-5"
            >
              <LogOut
                className="size-4 shrink-0 text-bronze"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Sign Out
            </button>
          </nav>
        </aside>

        <div className="min-w-0">
          {!mounted || checking ? (
            <p className="text-[13px] text-bronze">Loading your account…</p>
          ) : !configured && !demo ? (
            <div className="rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-14 text-center">
              <h1 className="font-display text-3xl text-espresso">
                Accounts Are Coming Soon
              </h1>
              <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-espresso/75">
                Customer accounts are not available yet. You can still browse,
                save pieces to your wishlist and check out as a guest in the
                meantime.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/login"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
                >
                  Sign In
                </Link>
                <Link
                  href="/collections/all"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : user ? (
            children
          ) : (
            <div className="rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-14 text-center">
              <h1 className="font-display text-3xl text-espresso">
                Please Sign In
              </h1>
              <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-espresso/75">
                Sign in to view your account
                {demo ? " (demo mode — stored only in this browser)" : ""}.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/login?next=${encodeURIComponent(SECTION_PATHS[active])}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige"
                >
                  Create Account
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
