"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { StoreInformation } from "./StoreInformation";
import { SearchBar } from "./SearchBar";
import { HeaderActions } from "./HeaderActions";
import { PrimaryNavigation } from "./PrimaryNavigation";
import { MobileMenu } from "./MobileMenu";
import { MobileSearch } from "./MobileSearch";
import { CartDrawer } from "./CartDrawer";

/**
 * Layers 2 + 3 — sticky main header and primary navigation.
 *
 * The announcement bar (rendered separately in the root layout) scrolls
 * away; this header sticks to the top. The logo sits in the centre
 * column of a 1fr/auto/1fr grid and is therefore centred in the viewport
 * at every breakpoint. The header always wears a frosted transparent
 * ivory ground (translucent ivory + backdrop blur), fully expanded at
 * the top of the page; past ~100px it smoothly compacts (shorter rows,
 * smaller logo/search, tighter nav spacing) over 500ms — restoring the
 * expanded state above the threshold. Reduced-motion visitors keep the
 * expanded header at all times.
 */
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const compactRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const nextCompact = !reducedMotion && window.scrollY > 100;
      if (nextCompact !== compactRef.current) {
        const wasCompact = compactRef.current;
        compactRef.current = nextCompact;
        setCompact(nextCompact);
        // Back above the threshold on desktop the inline field returns,
        // so close the compact search panel.
        if (
          wasCompact &&
          !nextCompact &&
          window.matchMedia("(min-width: 768px)").matches
        ) {
          setMobileSearchOpen(false);
        }
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-champagne/50 bg-ivory/80 backdrop-blur-md transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          compact && "shadow-[0_12px_32px_-20px_rgba(48,42,37,0.35)]",
        )}
      >
        <div
          className={cn(
            "mx-auto grid max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-4 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-10",
            compact
              ? "h-[64px] md:h-[70px] lg:h-[72px]"
              : "h-[80px] md:h-[94px] lg:h-[102px]",
          )}
        >
          {/* Left: mobile menu button / store information */}
          <div className="flex items-center justify-self-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className="-ml-2.5 inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors duration-200 hover:text-bronze md:hidden"
            >
              <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <StoreInformation compact={compact} />
          </div>

          {/* Centre: official logo, geometrically centred via the grid */}
          <div className="flex items-center justify-self-center">
            <BrandLogo
              className={
                compact
                  ? "w-[92px] sm:w-[100px] md:w-[112px] lg:w-[122px]"
                  : undefined
              }
            />
          </div>

          {/* Right: search + utility actions */}
          <div className="flex items-center gap-2 justify-self-end lg:gap-3">
            {/* In the compact state the search field collapses away
                (width/opacity transition, inert) and HeaderActions'
                standalone search icon takes its place. */}
            <SearchBar
              id="desktop-site-search"
              inert={compact}
              className={
                compact
                  ? "pointer-events-none hidden h-[28px] w-0 shrink-0 border-transparent opacity-0 md:flex"
                  : "hidden h-[32px] w-[96px] shrink-0 focus-within:w-[136px] md:flex lg:w-[132px] lg:focus-within:w-[168px]"
              }
            />
            <HeaderActions
              compact={compact}
              searchOpen={mobileSearchOpen}
              onSearchToggle={() => setMobileSearchOpen((open) => !open)}
            />
          </div>
        </div>

        <MobileSearch open={mobileSearchOpen} />
        <PrimaryNavigation compact={compact} />
      </header>

      <MobileMenu open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />
      <CartDrawer />
    </>
  );
}
