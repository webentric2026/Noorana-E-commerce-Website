"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Global buttery smooth scrolling (Lenis).
 *
 * Desktop wheel input is interpolated with restrained momentum;
 * touch scrolling stays native (`syncTouch` left off). Sticky headers
 * keep working because Lenis scrolls the window natively rather than
 * transforming a wrapper. Nested scrollers (drawers, horizontal rails)
 * opt out with `data-lenis-prevent`. Reduced-motion visitors get plain
 * native scrolling. Route changes jump to the top instantly (or to the
 * URL hash target, offset below the sticky header) so Lenis never
 * animates from the previous page's position.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (time: number) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
      anchors: { offset: -132 },
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const hash = window.location.hash;
    if (hash) {
      // The destination page may still be streaming in behind Suspense,
      // so retry until the hash target mounts.
      let attempts = 0;
      let timer = 0;
      const tryScrollToHash = () => {
        const target = document.querySelector(hash);
        if (target) {
          lenisRef.current?.scrollTo(target as HTMLElement, {
            immediate: true,
            force: true,
            offset: -132,
          });
          return;
        }
        if (attempts++ < 40) {
          timer = window.setTimeout(tryScrollToHash, 100);
        }
      };
      tryScrollToHash();
      return () => window.clearTimeout(timer);
    }
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return <>{children}</>;
}
