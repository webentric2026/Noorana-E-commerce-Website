"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import festiveImage from "@/assets/products/product-4/img_1551.png";
import weddingImage from "@/assets/products/product-3/1.png";
import semiBridalImage from "@/assets/products/product-6/2.png";
import bridalImage from "@/assets/products/product-7/1.png";

interface CollectionTile {
  title: string;
  href: string;
  image: StaticImageData;
  alt: string;
  position: string;
}

// Occasion collections over the launch catalogue's existing tier
// assignments — Festive (products 1–4), Wedding (products 1–6),
// Semi-Bridal & Bridesmaid (5–6), Bridal (product 7). Each tile links
// to its dedicated collection page; no duplicate product records.
const COLLECTIONS: CollectionTile[] = [
  {
    title: "Festive",
    href: "/collections/festive",
    image: festiveImage,
    alt: "Woman wearing a gold-tone fan-shaped temple pendant necklace with ruby-tone stones and matching arch earrings",
    position: "object-[50%_35%]",
  },
  {
    title: "Wedding",
    href: "/collections/wedding",
    image: weddingImage,
    alt: "Woman wearing a wide gold-tone square-motif choker necklace with stone detailing and matching jhumka earrings",
    position: "object-[50%_35%]",
  },
  {
    title: "Semi-Bridal & Bridesmaid",
    href: "/collections/semi-bridal-bridesmaid",
    image: semiBridalImage,
    alt: "Woman wearing a multi-strand pearl and bead necklace with a round filigree pendant and floral jhumka earrings",
    position: "object-[50%_30%]",
  },
  {
    title: "Bridal",
    href: "/collections/bridal",
    image: bridalImage,
    alt: "Bride wearing an elaborate gold-tone elephant choker set with matching earrings and maang tikka",
    position: "object-[50%_30%]",
  },
];

/**
 * Explore Our Collections — four occasion-led editorial tiles
 * (Festive / Wedding / Semi-Bridal & Bridesmaid / Bridal), each linking
 * to its dedicated collection page. Two columns on mobile/tablet,
 * four across on desktop; whole tile is the link.
 */
export function ExploreCollections() {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? false : { opacity: 0, y: 20 };

  return (
    <section
      aria-labelledby="explore-collections-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 pt-14 pb-14 sm:px-8 md:px-10 lg:px-14 lg:pt-16 lg:pb-16 xl:px-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-[560px] text-center"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Curated for your special moments
          </p>
          <h2
            id="explore-collections-heading"
            className="mt-3 font-display text-[42px] leading-[1.05] text-espresso lg:text-[52px]"
          >
            Explore Our <em className="italic">Collections</em>
          </h2>
          <p className="mt-4 text-[13.5px] leading-[1.85] text-espresso/75">
            Discover jewellery for every celebration, from festive gatherings to
            the moments that deserve something truly extraordinary.
          </p>
        </motion.div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {COLLECTIONS.map((collection, index) => (
            <motion.li
              key={collection.href}
              initial={entrance}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: reduceMotion ? 0 : index * 0.08,
                ease: "easeOut",
              }}
            >
              <Link
                href={collection.href}
                className="group block rounded-md focus-visible:ring-2 focus-visible:ring-satin-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory focus-visible:outline-none"
              >
                <span className="relative block aspect-[3/4] overflow-hidden rounded-md bg-beige">
                  <Image
                    src={collection.image}
                    alt={collection.alt}
                    fill
                    quality={88}
                    sizes="(max-width: 1023px) 50vw, 25vw"
                    className={`object-cover ${collection.position} transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]`}
                  />
                </span>
                <span className="mt-4 block">
                  <span className="block font-display text-[22px] leading-[1.15] text-espresso transition-colors duration-200 group-hover:text-bronze lg:text-[24px]">
                    {collection.title}
                  </span>
                  <span className="mt-1.5 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] text-bronze uppercase">
                    Explore Collection
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                    />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
