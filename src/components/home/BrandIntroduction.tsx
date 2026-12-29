"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { ROUTES } from "@/lib/navigation";
import brandVideo from "@/assets/brand-introduction-video.mp4";

/**
 * Brand introduction — concise editorial section pairing the brand film
 * (left on desktop) with the centred written introduction (right).
 * The video plays only while on screen, pauses when scrolled away,
 * never autoplays for reduced-motion visitors, and always offers a
 * visible pause/play control.
 */
export function BrandIntroduction() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Play when the film scrolls into view; pause when it leaves.
  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || reduceMotion === null) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!reduceMotion && !userPausedRef.current) {
            video.play().catch(() => {
              // Autoplay unavailable — the play control remains as fallback.
            });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  return (
    <section
      aria-labelledby="brand-introduction-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto grid w-full max-w-[1560px] items-center gap-10 px-5 pt-10 pb-14 sm:px-8 md:px-10 md:pt-12 md:pb-16 lg:px-14 lg:pt-12 lg:pb-20 xl:grid-cols-[52fr_48fr] xl:gap-20 xl:px-20">
        {/* Left — brand introduction copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto flex max-w-[520px] flex-col justify-center text-center xl:order-2 xl:mx-0 xl:h-full xl:text-left"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Get to know us
          </p>

          <h2
            id="brand-introduction-heading"
            className="mt-3 font-display text-[34px] leading-[1.08] text-espresso sm:text-[38px] xl:text-[40px]"
          >
            A Little About Nooranaa
          </h2>

          <p className="mt-2 text-[10px] font-normal tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Jewellery that celebrates you
          </p>

          <div className="mx-auto mt-3 max-w-[480px] space-y-2 text-[12.5px] leading-[1.65] text-espresso/80 xl:mx-0">
            <p>
              House of Nooranaa brings together the charm of traditional Indian
              jewellery and the beauty of contemporary design. From statement
              earrings and timeless jhumkas to elegant everyday pieces, our
              collections are made to complement your style and celebrate your
              individuality.
            </p>
            <p>
              Every piece is an expression of who you are, because jewellery is
              more than an accessory — it&apos;s your identity.
            </p>
          </div>

          <p className="mt-4 font-display text-[19px] text-espresso italic">
            Khud Ki Pehchaan.
          </p>

          <Link
            href={ROUTES.ourStory}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-espresso px-9 py-3 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Discover Our Story
          </Link>
        </motion.div>

        {/* Left on desktop — brand film in its own 16:9 container */}
        <motion.div
          ref={frameRef}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative aspect-video w-full overflow-hidden rounded-md bg-beige xl:order-1"
        >
          <video
            ref={videoRef}
            src={brandVideo}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
            aria-label="House of Nooranaa brand film"
          />
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="absolute right-3 bottom-3 z-10 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-ivory/90 text-espresso transition-colors duration-200 hover:bg-ivory"
          >
            {isPlaying ? (
              <Pause className="size-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Play
                className="size-4 translate-x-px"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
