"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { CATEGORY_META, CATEGORY_SLUGS, PRODUCTS } from "@/data/products";

// One representative product photograph per category, taken from the
// live catalogue data (assets/products).
const CATEGORY_CARDS = CATEGORY_SLUGS.map((slug) => {
  const product = PRODUCTS.find((item) => item.mainCategory === slug);
  return {
    slug,
    label: CATEGORY_META[slug].label,
    href: `/collections/${slug}`,
    image: product?.images[0],
    productName: product?.name ?? CATEGORY_META[slug].label,
  };
});

/**
 * Story shopping section — the three jewellery categories as clean
 * editorial image tiles linking to their listing pages, closing with
 * the Explore All Jewellery CTA.
 */
export function StoryShoppingSection() {
  return (
    <section
      aria-labelledby="story-shopping-heading"
      className="border-b border-champagne/50 bg-beige"
    >
      <div className="mx-auto w-full max-w-[1300px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-[560px] text-center"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Discover your style
          </p>
          <h2
            id="story-shopping-heading"
            className="mt-3 font-display text-[40px] leading-[1.08] text-espresso lg:text-[48px]"
          >
            Find the Pieces
            <br />
            That Feel Like <em className="italic">You.</em>
          </h2>
          <p className="mt-4 text-[13.5px] leading-[1.85] text-espresso/75">
            From expressive statement pieces to elegant everyday jewellery,
            discover designs that complement your style and let your
            individuality shine.
          </p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="mx-auto mt-10 grid max-w-[1080px] grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3"
        >
          {CATEGORY_CARDS.map(
            (card, index) =>
              card.image && (
                <li
                  key={card.slug}
                  className={
                    index === CATEGORY_CARDS.length - 1 &&
                    CATEGORY_CARDS.length % 2 === 1
                      ? "col-span-2 mx-auto w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.625rem)] md:col-span-1 md:mx-0 md:w-auto"
                      : undefined
                  }
                >
                  <Link href={card.href} className="group block">
                    <span className="relative block aspect-square overflow-hidden rounded-md bg-ivory">
                      <Image
                        src={card.image}
                        alt={card.productName}
                        fill
                        quality={88}
                        sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 340px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-3 block text-center font-display text-[20px] text-espresso transition-colors duration-200 group-hover:text-bronze">
                      {card.label}
                    </span>
                  </Link>
                </li>
              ),
          )}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-11 text-center"
        >
          <Link
            href="/collections/all"
            className="inline-flex items-center justify-center rounded-full bg-espresso px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Explore All Jewellery
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
