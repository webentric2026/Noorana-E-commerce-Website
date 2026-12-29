"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const SPLASH_MS = 2000;
const REDUCED_SPLASH_MS = 450;
const EXIT_MS = 950;
const REDUCED_EXIT_MS = 350;
const EXIT_EASE = [0.76, 0, 0.24, 1] as const;
const ENTER_EASE = [0.22, 1, 0.36, 1] as const;

type Phase = "loading" | "leaving" | "done";

/**
 * Elegant opening splash for House of Nooranaa.
 *
 * Ivory ground, the gold logo settles in over a hairline champagne frame,
 * a satin-gold rule draws itself beneath, then — after ~2s — the whole
 * panel slides up like a curtain. Clicking anywhere skips the wait.
 * Reduced-motion visitors get a brief fade instead of the slide.
 */
export function LoadingScreen() {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("loading");
  const timers = useRef<number[]>([]);

  const leaving = phase === "leaving";
  const splashMs = reduceMotion ? REDUCED_SPLASH_MS : SPLASH_MS;
  const exitMs = reduceMotion ? REDUCED_EXIT_MS : EXIT_MS;

  const beginLeave = () => {
    if (phase !== "loading") return;
    setPhase("leaving");
    timers.current.push(window.setTimeout(() => setPhase("done"), exitMs));
  };

  // Hold for ~2s, then lift the curtain. Runs once, on first mount only.
  useEffect(() => {
    if (reduceMotion === null) return;
    const pending = timers.current;
    const timer = window.setTimeout(
      () => {
        setPhase("leaving");
        timers.current.push(
          window.setTimeout(
            () => setPhase("done"),
            reduceMotion ? REDUCED_EXIT_MS : EXIT_MS,
          ),
        );
      },
      reduceMotion ? REDUCED_SPLASH_MS : SPLASH_MS,
    );
    pending.push(timer);
    return () => {
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, [reduceMotion]);

  // Lock scroll while the splash is on screen.
  useEffect(() => {
    if (phase === "done") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <motion.div
      role="status"
      aria-label="Loading House of Nooranaa"
      onClick={beginLeave}
      initial={false}
      animate={
        leaving
          ? reduceMotion
            ? { y: "0%", opacity: 0 }
            : { y: "-100%", opacity: 1 }
          : { y: "0%", opacity: 1 }
      }
      transition={
        leaving ? { duration: exitMs / 1000, ease: EXIT_EASE } : { duration: 0 }
      }
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-ivory"
    >
      {/* Hairline inner frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{
          duration: 0.9,
          delay: leaving ? 0 : 0.35,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute inset-3 border border-champagne/60 sm:inset-5"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={
            leaving
              ? reduceMotion
                ? { opacity: 0, y: 0 }
                : { opacity: 0, y: -16 }
              : { opacity: 1, y: 0 }
          }
          transition={
            leaving
              ? { duration: 0.4, ease: "easeIn" }
              : { duration: 0.9, delay: 0.1, ease: ENTER_EASE }
          }
          className="flex flex-col items-center"
        >
          <Image
            src="/images/brand/logo.png"
            alt=""
            aria-hidden="true"
            width={2472}
            height={1299}
            quality={90}
            priority
            sizes="(max-width: 639px) 200px, 248px"
            className="h-auto w-[200px] sm:w-[248px]"
          />

          {/* Satin-gold rule drawing itself beneath the logo */}
          <div
            aria-hidden="true"
            className="mt-9 h-px w-[168px] overflow-hidden bg-champagne/60"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: splashMs / 1000,
                ease: [0.65, 0, 0.35, 1],
              }}
              className="h-full w-full origin-left bg-satin-gold"
            />
          </div>

          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, rotate: 45, scale: 0.6 }}
            animate={{
              opacity: leaving ? 0 : 1,
              rotate: 45,
              scale: leaving ? 0.8 : 1,
            }}
            transition={{
              duration: 0.5,
              delay: leaving ? 0 : 1.05,
              ease: "easeOut",
            }}
            className="mt-4 block size-[5px] bg-satin-gold"
          />
        </motion.div>
      </div>

      <motion.p
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{
          duration: 0.8,
          delay: leaving ? 0 : 0.85,
          ease: "easeOut",
        }}
        className="absolute inset-x-0 bottom-9 text-center text-[10px] font-medium tracking-[0.32em] text-bronze uppercase sm:bottom-11"
      >
        Luxury Jewellery
      </motion.p>

      <span className="sr-only">Loading House of Nooranaa</span>
    </motion.div>
  );
}
