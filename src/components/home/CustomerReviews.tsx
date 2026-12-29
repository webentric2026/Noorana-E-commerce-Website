"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Review {
  id: number;
  title: string;
  content: string;
  attribution: string;
}

// Supplied customer feedback, edited for readability by the brand.
// No names, initials, ratings or purchase claims are added.
const REVIEWS: Review[] = [
  {
    id: 1,
    title: "Beautiful Jhumka Earrings",
    content:
      "I received the jhumka earrings and they're absolutely beautiful. Thank you so much!",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 2,
    title: "Impressive Product Quality",
    content:
      "I received my parcel today, and it's even better than I expected. The product quality is so good! Best wishes for your brand. Keep growing!",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 3,
    title: "Absolutely Gorgeous",
    content:
      "The jewellery is gorgeous! Thank you so much. I'm so happy with my purchase.",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 4,
    title: "Loved the Earrings",
    content:
      "I received my order. The earrings look amazing! I can't wait to try them on. Thank you so much!",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 5,
    title: "Exceeded My Expectations",
    content:
      "I just returned from vacation and opened my parcel. I'm genuinely amazed by the quality of the earrings. I absolutely love them, and the little complimentary gift was beautiful too. Thank you for such a wonderful experience!",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 6,
    title: "A Dream Come True",
    content:
      "I received the Mehru earrings, and they're truly like a teenage dream! Thank you for such a lovely product.",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 7,
    title: "Exactly What I Expected",
    content:
      "I received the earrings today. They're really beautiful, and the colour is exactly as I expected. I also loved the complimentary bangles. Thank you for making shopping with you so special!",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 8,
    title: "Quality That Surprised Me",
    content:
      "The earrings are so pretty! I honestly wasn't sure what to expect from the black-and-silver finish, but the quality genuinely surprised me. They're beautiful, and I absolutely love them. Thank you so much!",
    attribution: "House of Nooranaa Customer",
  },
  {
    id: 9,
    title: "A Gift Worth Sharing",
    content:
      "My mum received the parcel, and she absolutely loved it! Thank you for the beautiful complimentary bangle. She's sending it to me in Australia, and I'll share pictures once I receive it.",
    attribution: "House of Nooranaa Customer",
  },
];

const AUTOPLAY_MS = 4800;

type Position = "center" | "left" | "right" | "hidden";

function positionFor(index: number, active: number): Position {
  const count = REVIEWS.length;
  if (index === active) return "center";
  if (index === (active + 1) % count) return "right";
  if (index === (active - 1 + count) % count) return "left";
  return "hidden";
}

const POSITION_STYLES: Record<
  Position,
  { x: string; scale: number; rotate: number; opacity: number; zIndex: number }
> = {
  center: { x: "0%", scale: 1, rotate: 0, opacity: 1, zIndex: 30 },
  left: { x: "-64%", scale: 0.9, rotate: -5, opacity: 0.85, zIndex: 20 },
  right: { x: "64%", scale: 0.9, rotate: 5, opacity: 0.85, zIndex: 20 },
  hidden: { x: "64%", scale: 0.82, rotate: 5, opacity: 0, zIndex: 0 },
};

/**
 * Layered customer-review carousel: one prominent centre card with the
 * previous/next reviews peeking from behind at a slight rotation. All
 * nine reviews rotate through the centre (circular), autoplaying every
 * 4.8s unless hovered, focused, touched, the tab is hidden, or the
 * visitor prefers reduced motion.
 */
export function CustomerReviews() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const showNext = () =>
    setActiveIndex((index) => (index + 1) % REVIEWS.length);
  const showPrevious = () =>
    setActiveIndex((index) => (index - 1 + REVIEWS.length) % REVIEWS.length);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (paused || tabHidden || reduceMotion) return;
    const timer = window.setTimeout(showNext, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, tabHidden, reduceMotion]);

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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }
  };

  const activeReview = REVIEWS[activeIndex];

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="border-b border-champagne/50 bg-beige"
    >
      <div className="mx-auto w-full max-w-[1250px] px-5 py-14 sm:px-8 md:px-10 lg:px-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Hear it from our customers
          </p>
          <h2
            id="customer-reviews-heading"
            className="mt-3 font-display text-[44px] leading-[1.05] text-espresso lg:text-[52px]"
          >
            Little Words, Big Smiles.
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[13px] leading-[1.8] text-espresso/75 sm:text-[13.5px]">
            Every order carries a little story. Here&apos;s what our customers
            have to say about their House of Nooranaa experience.
          </p>
        </motion.div>

        <div
          role="group"
          aria-label="Customer reviews carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStart.current = null;
            setPaused(false);
          }}
          className="relative mx-auto mt-10 h-[410px] max-w-[1150px] touch-pan-y overflow-hidden sm:h-[380px] lg:h-[360px]"
        >
          <AnimatePresence initial={false}>
            {REVIEWS.map((review, index) => {
              const position = positionFor(index, activeIndex);
              const style = POSITION_STYLES[position];
              const isCenter = position === "center";
              return (
                <motion.div
                  key={review.id}
                  initial={false}
                  animate={style}
                  transition={{
                    duration: reduceMotion ? 0.15 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-hidden={!isCenter}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ zIndex: style.zIndex }}
                >
                  <article
                    className={cn(
                      "flex w-[min(460px,88vw)] flex-col rounded-xl border border-champagne bg-ivory p-7 shadow-[0_18px_40px_-22px_rgba(48,42,37,0.35)] sm:p-8",
                      !isCenter && "pointer-events-none",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-[42px] leading-[0.55] text-satin-gold"
                    >
                      &ldquo;
                    </span>
                    <h3 className="mt-4 font-display text-[23px] leading-[1.15] text-espresso">
                      {review.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.75] text-bronze">
                      {review.content}
                    </p>
                    <p className="mt-5 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] text-bronze uppercase">
                      <span
                        aria-hidden="true"
                        className="inline-block h-px w-6 bg-satin-gold"
                      />
                      {review.attribution}
                    </p>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-9 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous review"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-champagne bg-ivory text-espresso transition-colors duration-200 hover:bg-beige"
          >
            <ChevronLeft
              className="size-[18px]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
          <div className="flex items-center gap-1">
            {REVIEWS.map((review, index) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show review ${index + 1}: ${review.title}`}
                aria-current={index === activeIndex ? true : undefined}
                className="flex h-6 cursor-pointer items-center justify-center px-1.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-6 bg-espresso"
                      : "w-1.5 bg-bronze/40 hover:bg-bronze/70"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next review"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-champagne bg-ivory text-espresso transition-colors duration-200 hover:bg-beige"
          >
            <ChevronRight
              className="size-[18px]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {activeReview ? `${activeReview.title}. ${activeReview.content}` : ""}
        </p>

        <p className="mt-8 text-center text-[10px] font-medium tracking-[0.24em] text-bronze uppercase">
          Real words. Real experiences.
        </p>
      </div>
    </section>
  );
}
