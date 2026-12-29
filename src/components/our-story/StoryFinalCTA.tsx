"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { InstagramIcon } from "@/components/home/InstagramShowcase";

const INSTAGRAM_URL = "https://www.instagram.com/nooranaa.official/";

/**
 * Final CTA — typography-led espresso closing section: brand message,
 * the Explore All Jewellery pill, and a quiet Instagram link.
 */
export function StoryFinalCTA() {
  return (
    <section
      aria-labelledby="story-final-cta-heading"
      className="border-b border-champagne/50 bg-espresso"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto w-full max-w-[760px] px-5 py-20 text-center sm:px-8 lg:py-24"
      >
        <p className="text-[10px] font-medium tracking-[0.24em] text-satin-gold uppercase sm:text-[11px]">
          Your story starts here
        </p>
        <h2
          id="story-final-cta-heading"
          className="mt-4 font-display text-[44px] leading-[1.08] text-ivory sm:text-[52px] lg:text-[60px]"
        >
          Be Yourself.
          <br />
          <em className="text-satin-gold italic">Wear What You Love.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[520px] text-[13.5px] leading-[1.85] text-champagne/85">
          Explore the House of Nooranaa collection and find jewellery that feels
          like you. Because your style should always be your own.
        </p>
        <Link
          href="/collections/all"
          className="mt-9 inline-flex items-center justify-center rounded-full bg-ivory px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase transition-colors duration-300 hover:bg-champagne"
        >
          Explore All Jewellery
        </Link>
        <p className="mt-7 text-[12px] text-champagne/75">
          Follow our journey on Instagram.
        </p>
        <Link
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="House of Nooranaa on Instagram, @nooranaa.official (opens in a new tab)"
          className="mt-2 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] text-ivory underline-offset-4 transition-colors duration-200 hover:text-satin-gold hover:underline"
        >
          <InstagramIcon className="size-4" />
          @nooranaa.official
        </Link>
      </motion.div>
    </section>
  );
}
