"use client";

import Image from "next/image";
import { motion } from "motion/react";
import beginningImage from "@/assets/our-story-page/our-beginning.jpg";

/**
 * Our Beginning — editorial image-and-text on soft beige. The supplied
 * photograph (hands crafting earrings at a workbench) sits left on
 * desktop with a slightly taller 16:10 frame so it balances the copy
 * column without stretching the source 16:9 crop excessively.
 */
export function OurBeginning() {
  return (
    <section
      aria-labelledby="our-beginning-heading"
      className="border-b border-champagne/50 bg-beige"
    >
      <div className="mx-auto grid w-full max-w-[1300px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[48fr_52fr] lg:items-stretch lg:gap-16 lg:px-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:h-full"
        >
          <div className="relative aspect-video overflow-hidden rounded-md bg-beige lg:aspect-auto lg:h-full">
            <Image
              src={beginningImage}
              alt="Hands crafting gold earrings at a jeweller's workbench in warm light"
              fill
              quality={90}
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="order-1 mx-auto flex max-w-[520px] flex-col justify-center text-center lg:mx-0 lg:h-full lg:text-left"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Where it all began
          </p>
          <h2
            id="our-beginning-heading"
            className="mt-4 font-display text-[38px] leading-[1.12] text-espresso sm:text-[44px] lg:text-[48px]"
          >
            Every Beautiful Story
            <br />
            Begins with a <em className="italic">Dream.</em>
          </h2>
          <div className="mt-5 space-y-4 text-[13.5px] leading-[1.85] text-espresso/80">
            <p>
              House of Nooranaa began with a simple thought — jewellery should
              be more than an accessory. It should be a reflection of the person
              wearing it.
            </p>
            <p>
              What started as an idea grew into a space where we could bring
              together beautiful jewellery, personal style and the joy of
              discovering something that feels uniquely yours.
            </p>
            <p>
              We wanted to create a place where everyone could find pieces that
              complement their personality, celebrate their individuality and
              make everyday moments feel a little more special.
            </p>
            <p>
              And that is the thought we continue to carry with House of
              Nooranaa.
            </p>
          </div>
          <p className="mt-6 font-display text-[19px] text-espresso italic">
            A little dream. A growing journey. And a whole lot of love behind
            every order.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
