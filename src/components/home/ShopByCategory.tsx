"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import necklaceImage from "@/assets/necklaces-category.png";
import earringsImage from "@/assets/earrings-category.png";
import nathImage from "@/assets/nose-jewellary-category.png";

interface CategoryCard {
  label: string;
  href: string;
  image: StaticImageData;
  alt: string;
  position: string;
}

// Launch categories only, using the dedicated category images
// (src/assets/*-category.png) supplied for this section.
const CATEGORIES: CategoryCard[] = [
  {
    label: "Necklaces",
    href: "/collections/necklaces",
    image: necklaceImage,
    alt: "Gold floral necklace with clear stones and pearl drops on a beige background",
    position: "object-[50%_50%]",
  },
  {
    label: "Earrings",
    href: "/collections/earrings",
    image: earringsImage,
    alt: "Crystal leaf drop earrings and enamel jhumka earrings with pearl drops on a beige pedestal",
    position: "object-[50%_50%]",
  },
  {
    label: "Nose Jewelry",
    href: "/collections/nose-jewelry",
    image: nathImage,
    alt: "Floral gold nath nose ring with clear and ruby-tone stones, pearl drops and a pearl chain on a beige background",
    position: "object-[50%_45%]",
  },
];

/**
 * Shop by Category — three editorial category cards in a row on desktop,
 * horizontally scrollable on tablet/mobile. Espresso labels sit at the
 * bottom-left of each photograph; the whole card is the link.
 */
export function ShopByCategory() {
  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 pt-14 pb-14 sm:px-8 md:px-10 lg:px-14 lg:pt-16 lg:pb-16 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            The Collection
          </p>
          <h2
            id="shop-by-category-heading"
            className="mt-3 font-display text-[42px] leading-[1.05] text-espresso lg:text-[48px]"
          >
            Shop by <em className="italic">Category</em>
          </h2>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          tabIndex={0}
          aria-label="Jewellery categories — scroll horizontally"
          data-lenis-prevent
          className="mx-auto mt-10 flex w-full [scrollbar-width:none] gap-4 overflow-x-auto pb-2 lg:grid lg:w-[75%] lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((category) => (
            <li
              key={category.label}
              className="w-[180px] shrink-0 snap-start lg:w-auto"
            >
              <Link
                href={category.href}
                className="group relative block aspect-square overflow-hidden rounded-xl bg-beige"
              >
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  quality={88}
                  sizes="(max-width: 1023px) 180px, 25vw"
                  className={`object-cover ${category.position} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
                <span className="absolute bottom-3 left-3 z-10 rounded-full bg-espresso px-3.5 py-1.5 text-[10px] font-medium tracking-[0.12em] text-ivory uppercase">
                  {category.label}
                </span>
              </Link>
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-9 flex flex-col items-center gap-4 text-center"
        >
          <p className="text-[13px] text-espresso/80">
            Can&apos;t decide? Browse the entire collection.
          </p>
          <Link
            href="/collections/all"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Shop All Jewellery
            <ArrowRight
              className="size-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
