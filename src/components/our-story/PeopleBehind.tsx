"use client";

import Image from "next/image";
import { motion } from "motion/react";
import peopleImage from "@/assets/our-story-page/people-behind.jpg";

/**
 * People Behind — text left, photograph right on desktop; stacked on
 * mobile. No team cards, names or titles are invented.
 */
export function PeopleBehind() {
  return (
    <section
      aria-labelledby="people-behind-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto grid w-full max-w-[1300px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[52fr_48fr] lg:items-stretch lg:gap-16 lg:px-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto flex max-w-[520px] flex-col justify-center text-center lg:order-2 lg:mx-0 lg:h-full lg:text-left"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            The people behind Nooranaa
          </p>
          <h2
            id="people-behind-heading"
            className="mt-4 font-display text-[38px] leading-[1.12] text-espresso sm:text-[44px] lg:text-[48px]"
          >
            A Personal Touch
            <br />
            Behind Every <em className="italic">Order.</em>
          </h2>
          <div className="mt-5 space-y-4 text-[13.5px] leading-[1.85] text-espresso/80">
            <p>
              Behind House of Nooranaa are people who care about every little
              detail — from discovering beautiful jewellery to preparing each
              order with attention and love.
            </p>
            <p>
              We believe the experience of receiving jewellery should feel just
              as special as choosing it.
            </p>
            <p>
              Every message, every order and every customer connection becomes a
              meaningful part of our journey.
            </p>
            <p>
              We are grateful to everyone who has trusted us, supported our
              little venture and become a part of the House of Nooranaa family.
            </p>
          </div>
          <p className="mt-6 font-display text-[19px] text-espresso italic">
            Thank you for being a part of our story.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="lg:order-1 lg:h-full"
        >
          <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-beige lg:aspect-auto lg:h-full">
            <Image
              src={peopleImage}
              alt="A member of the House of Nooranaa team handcrafting jewellery at a workbench"
              fill
              quality={90}
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
