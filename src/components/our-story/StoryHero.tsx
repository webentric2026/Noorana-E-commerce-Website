"use client";

import Image from "next/image";
import { motion } from "motion/react";
import heroImage from "@/assets/our-story-page/our-story-hero.jpg";

/**
 * Our Story hero — asymmetric editorial split: campaign portrait left,
 * brand philosophy right on desktop; stacked text-first on mobile.
 */
export function StoryHero() {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto grid w-full max-w-[1300px] items-center gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[52fr_48fr] lg:items-stretch lg:gap-16 lg:px-12 lg:pt-16 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-beige sm:aspect-[3/2] lg:aspect-auto lg:h-full">
            <Image
              src={heroImage}
              alt="Woman wearing large ornate gold jhumka earrings with pearl drops"
              fill
              priority
              quality={90}
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover object-[62%_50%]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: "easeOut" }}
          className="order-1 mx-auto flex max-w-[520px] flex-col justify-center text-center lg:order-2 lg:mx-0 lg:h-full lg:text-left"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Our Story
          </p>
          <h1 className="mt-4 font-display text-[44px] leading-[1.08] text-espresso sm:text-[54px] lg:text-[62px]">
            More Than Jewellery.
            <br />A Part of Your <em className="italic">Identity.</em>
          </h1>
          <p className="mt-5 max-w-[460px] text-[14.5px] leading-[1.85] text-bronze">
            At House of Nooranaa, we believe jewellery is more than something
            you wear. It&apos;s a way to express who you are, celebrate your
            individuality and make every moment a little more special.
          </p>
          <div className="mt-9">
            <p className="font-display text-[15px] tracking-[0.28em] text-espresso uppercase">
              House of Nooranaa
            </p>
            <p className="mt-1.5 text-[10px] font-medium tracking-[0.24em] text-bronze uppercase">
              Khud Ki Pehchaan.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
