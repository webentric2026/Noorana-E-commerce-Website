"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import festiveImage from "@/assets/products/product-2/1.png";
import semiBridalImage from "@/assets/products/product-5/1.png";
import bridalDetailImage from "@/assets/products/product-7/2.png";
import bridalHeroImage from "@/assets/products/product-7/1.png";
import { getProductBySlug } from "@/data/products";

interface EditorialCollection {
  title: string;
  description: string;
  href: string;
  image: StaticImageData;
  alt: string;
  position: string;
  /** "light" banners carry ivory text over dark photography;
   *  "dark" banners carry espresso text over light photography. */
  theme: "light" | "dark";
}

// The three occasion tiers of Festive & Wedding Wear, each linking to
// the collection page (bridal banner to the hero product itself).
const COLLECTIONS: EditorialCollection[] = [
  {
    title: "Festive & Wedding Wear",
    description:
      "Light to statement festive pieces for festivals, family functions, wedding guests and special occasions.",
    href: "/collections/festive-wedding-wear",
    image: festiveImage,
    alt: "Woman wearing a gold temple necklace set with green centrepiece and matching earrings",
    position: "object-[50%_42%]",
    theme: "light",
  },
  {
    title: "Semi-Bridal & Bridesmaid",
    description:
      "Elevated occasion wear for bridesmaids, engagements and pre-wedding celebrations.",
    href: "/collections/festive-wedding-wear#semi-bridal",
    image: semiBridalImage,
    alt: "Woman wearing a multi-strand pearl and bead necklace with a large oval pendant and jhumka earrings",
    position: "object-[50%_42%]",
    theme: "light",
  },
  {
    title: "Bridal / Bride Only",
    description:
      "The elephant choker bridal set with maang tikka — made for the bride's most special moments.",
    href: "/products/elephant-choker-bridal-set",
    image: bridalDetailImage,
    alt: "Close-up of the elephant motif gold-tone bridal choker set on deep red velvet",
    position: "object-[50%_45%]",
    theme: "light",
  },
];

const bridalProduct = getProductBySlug("elephant-choker-bridal-set");

/**
 * Single editorial banner. On mobile/tablet only the collection heading
 * shows by default; an arrow button on the right pulls the description
 * and CTA up into view, and the same button (arrow flipped) tucks them
 * back down. On desktop the copy is always visible and the frosted
 * panel fades out on hover to reveal the full photograph.
 */
function EditorialBanner({
  collection,
  index,
}: {
  collection: EditorialCollection;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const dark = collection.theme === "dark";

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: "easeOut",
      }}
      className="w-full shrink-0 snap-start md:w-[340px] lg:w-auto"
    >
      <article className="group relative aspect-[4/3] overflow-hidden rounded-md bg-beige sm:aspect-[16/10] md:aspect-[10/11]">
        <Image
          src={collection.image}
          alt={collection.alt}
          fill
          quality={88}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 340px, 400px"
          className={`object-cover ${collection.position} transition-transform duration-700 ease-out group-focus-within:scale-[1.03] group-hover:scale-[1.03]`}
        />

        {/* Frosted copy panel; fades out on hover (desktop) so the full
            photograph is revealed. The stretched link below keeps the
            whole banner clickable; the toggle sits above it. */}
        {/* Copy layer above the stretched link so the toggle button
            receives its own clicks. The frosted backdrop is sized to
            this panel and fades out on hover (desktop), as do the
            heading/description; the CTA stays visible. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div
            aria-hidden="true"
            className={`absolute inset-0 backdrop-blur-[6px] transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-0 ${
              dark
                ? "bg-gradient-to-t from-ivory/65 via-ivory/35 to-ivory/10"
                : "bg-gradient-to-t from-espresso/60 via-espresso/35 to-espresso/15"
            }`}
          />
          <div className="relative p-6">
            <div className="flex items-center justify-between gap-3">
              <h3
                className={`font-display text-[26px] leading-[1.1] uppercase transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-0 ${
                  dark ? "text-espresso" : "text-ivory"
                }`}
              >
                {collection.title}
              </h3>
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                aria-expanded={expanded}
                aria-label={
                  expanded
                    ? `Hide ${collection.title} details`
                    : `Show ${collection.title} details`
                }
                className="pointer-events-auto flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-sm transition-colors duration-200 hover:bg-ivory lg:hidden"
              >
                {expanded ? (
                  <ChevronDown
                    className="size-[18px]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronUp
                    className="size-[18px]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out lg:grid-rows-[1fr] lg:opacity-100 ${
                expanded
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={`mt-2.5 max-w-[300px] text-[12px] leading-[1.6] transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-0 ${
                    dark ? "text-espresso/80" : "text-ivory/85"
                  }`}
                >
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex items-center justify-center rounded-full bg-ivory px-5 py-2.5 text-[10px] font-semibold tracking-[0.12em] text-espresso uppercase shadow-sm">
                  Explore Collection
                </span>
              </div>
            </div>
          </div>
        </div>

        <Link
          href={collection.href}
          aria-label={`Explore ${collection.title}`}
          className="absolute inset-0 z-10"
        />
      </article>
    </motion.li>
  );
}

/**
 * "Go on. Indulge." — three editorial collection banners with full-bleed
 * campaign photography, bottom-aligned copy and individual CTAs.
 * Desktop: three equal banners in a row; tablet: horizontal scroll
 * row; mobile: stacked full-width columns.
 */
export function FeaturedEditorialCollections() {
  return (
    <section
      aria-labelledby="editorial-collections-heading"
      className="border-b border-champagne/50 bg-ivory"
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
            Made to be yours
          </p>
          <h2
            id="editorial-collections-heading"
            className="mt-3 font-display text-[44px] leading-[1.05] text-espresso lg:text-[52px]"
          >
            Go on. <em className="text-satin-gold italic">Indulge.</em>
          </h2>
        </motion.div>

        {/* Bridal hero — product 7, the Festive & Wedding Wear hero set */}
        {bridalProduct && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="mt-10 grid overflow-hidden rounded-xl lg:grid-cols-2"
          >
            <div className="relative aspect-[4/3] bg-beige lg:aspect-auto lg:h-full">
              <Image
                src={bridalHeroImage}
                alt="Bride wearing the elephant choker bridal set with matching earrings and maang tikka"
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <div className="flex flex-col justify-center bg-espresso p-8 lg:p-12">
              <span className="inline-flex w-fit rounded-full border border-satin-gold/60 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-satin-gold uppercase">
                Bridal Exclusive
              </span>
              <h3 className="mt-5 font-display text-[36px] leading-[1.1] text-ivory lg:text-[44px]">
                {bridalProduct.name}
              </h3>
              <p className="mt-4 max-w-[440px] text-[13.5px] leading-[1.85] text-champagne/90">
                {bridalProduct.description}
              </p>
              <div className="mt-8">
                <Link
                  href={`/products/${bridalProduct.slug}`}
                  className="inline-flex items-center justify-center rounded-full bg-ivory px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase transition-colors duration-300 hover:bg-champagne"
                >
                  View the Bridal Set
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        <ul
          data-lenis-prevent
          className="mt-10 grid grid-cols-1 gap-5 md:flex md:snap-x md:[scrollbar-width:none] md:gap-4 md:overflow-x-auto md:pb-2 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 md:[&::-webkit-scrollbar]:hidden"
          aria-label="Featured collections"
          tabIndex={0}
        >
          {COLLECTIONS.map((collection, index) => (
            <EditorialBanner
              key={collection.title}
              collection={collection}
              index={index}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
