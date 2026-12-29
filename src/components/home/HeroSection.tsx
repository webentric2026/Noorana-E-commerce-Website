"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ROUTES } from "@/lib/navigation";
import heroImage1 from "@/assets/hero_images/1.jpg";
import heroImage2 from "@/assets/hero_images/2.jpg";
import heroImage4 from "@/assets/hero_images/4.jpg";

interface HeroSlide {
  src: StaticImageData;
  alt: string;
  position: string;
}

// Slideshow order: warm ivory bangles, pearl necklace, oxidised jhumka.
// hero_images/3 (watermarked flat-lay) and 5 (red background) are
// intentionally excluded — files remain in the assets folder.
const SLIDES: HeroSlide[] = [
  {
    src: heroImage2,
    alt: "Pair of gold floral bangles resting on white fabric",
    position: "object-[50%_42%]",
  },
  {
    src: heroImage4,
    alt: "Gold necklace with pearls and green stones on a brown background",
    position: "object-[50%_55%]",
  },
  {
    src: heroImage1,
    alt: "Oxidised silver jhumka earring hanging against a softly blurred warm background",
    position: "object-[48%_50%]",
  },
];

const SLIDE_INTERVAL_MS = 4500;

/**
 * Premium editorial hero for House of Nooranaa.
 *
 * Frameless warm-ivory section sized to the viewport below the navbar
 * (announcement 32px + main header + nav row = 178px tablet / 186px
 * desktop), so on desktop the whole hero fits on screen without
 * scrolling. Typography sits left; the campaign photograph is the only
 * boxed element — a standalone, softly rounded rectangle on the right.
 *
 * Campaign photography: House of Nooranaa assets in
 * src/assets/hero_images (slides 2, 4, 1), crossfaded every 4.5s.
 */
export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const showNext = () => setActiveIndex((index) => (index + 1) % SLIDES.length);
  const showPrevious = () =>
    setActiveIndex((index) => (index - 1 + SLIDES.length) % SLIDES.length);

  // Horizontal swipe (mobile/tablet touch): left = next, right = previous.
  // Vertical scrolling is left alone via `touch-pan-y` on the container.
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
    setPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    setPaused(false);
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) showNext();
      else showPrevious();
    }
  };

  const handleTouchCancel = () => {
    touchStart.current = null;
    setPaused(false);
  };

  // Advance the slideshow unless paused (hover/focus) or reduced motion.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, reduceMotion]);
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-champagne/50 bg-ivory md:h-[calc(100svh_-_178px)] md:max-h-[680px] md:min-h-[540px] lg:h-[calc(100svh_-_186px)] lg:max-h-none lg:min-h-[580px]"
    >
      <div className="mx-auto grid h-full w-full max-w-[1560px] gap-12 px-5 py-10 sm:px-8 md:grid-cols-[48fr_46fr] md:gap-8 md:px-10 md:py-0 lg:gap-12 lg:px-14 xl:gap-16 xl:px-20">
        {/* Left content — no border, no card, same ivory ground as the page */}
        {/* Content column height matches the image box (76%) — the image
            is never stretched; the content redistributes within it. */}
        <div className="flex min-h-0 flex-col text-espresso md:h-[76%] md:self-center">
          <div className="text-center">
            <p className="font-display text-[17px] leading-none tracking-[0.08em] whitespace-nowrap uppercase sm:text-[19px] lg:text-[24px]">
              House of Nooranaa
            </p>
            <p className="mt-2.5 text-[9px] font-normal tracking-[0.18em] whitespace-nowrap text-bronze uppercase sm:text-[10px]">
              Khud Ki Pehchaan
            </p>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center py-12 text-center md:py-6">
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="text-center font-display text-[clamp(2.25rem,5.4vw,5rem)] leading-[1.02] tracking-[0.01em] text-espresso uppercase"
            >
              Timeless
              <br />
              Fine Jewellery
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
              className="mt-5 text-[10px] font-normal tracking-[0.28em] text-bronze uppercase sm:text-[11px]"
            >
              Designed to reflect you
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <p className="max-w-[420px] text-center text-[12px] leading-[1.85] tracking-[0.01em] text-espresso/80 sm:text-[12.5px] lg:text-[13px]">
              Discover thoughtfully designed fine jewellery that celebrates
              individuality, timeless beauty and the art of everyday elegance.
              Explore a collection where traditional craftsmanship meets
              contemporary design, creating pieces to cherish for years to come.
            </p>
            <Link
              href={ROUTES.collections}
              className="mt-9 inline-flex items-center justify-center rounded-full bg-espresso px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
            >
              Explore the Collection
            </Link>
          </motion.div>
        </div>

        {/* Right campaign slideshow — the only boxed element on the hero */}
        <div
          className="flex items-center justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: "easeOut" }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
            className="relative aspect-[4/5] w-[92%] touch-pan-y overflow-hidden rounded-md bg-beige md:aspect-auto md:h-[76%]"
          >
            {SLIDES.map((slide, index) => {
              const active = index === activeIndex;
              return (
                <motion.div
                  key={slide.alt}
                  initial={false}
                  animate={{
                    opacity: active ? 1 : 0,
                    scale: active ? 1 : 1.05,
                  }}
                  transition={{
                    opacity: {
                      duration: reduceMotion ? 0.2 : 1,
                      ease: "easeInOut",
                    },
                    scale: { duration: active ? 5.5 : 1, ease: "easeOut" },
                  }}
                  aria-hidden={!active}
                  className="pointer-events-none absolute inset-0"
                  style={{ zIndex: active ? 10 : 0 }}
                >
                  <Image
                    src={slide.src}
                    alt={active ? slide.alt : ""}
                    fill
                    priority={index === 0}
                    quality={88}
                    sizes="(max-width: 767px) 92vw, 44vw"
                    className={`object-cover ${slide.position}`}
                  />
                </motion.div>
              );
            })}

            {/* Soft scrim so the indicators stay legible on light slides */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-espresso/25 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center gap-1">
              {SLIDES.map((slide, index) => (
                <button
                  key={slide.alt}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show image ${index + 1} of ${SLIDES.length}`}
                  aria-current={index === activeIndex ? true : undefined}
                  className="flex h-6 cursor-pointer items-center justify-center px-1.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-6 bg-ivory"
                        : "w-1.5 bg-champagne/90 hover:bg-champagne"
                    }`}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
