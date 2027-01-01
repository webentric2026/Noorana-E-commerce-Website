"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import traditionImage from "@/assets/products/product-4/3.png";
import expressImage from "@/assets/products/product-5/1.png";
import memorableImage from "@/assets/products/product-7/1.png";

interface EditorialCollection {
  title: string;
  description: string;
  cta: string;
  href: string;
  image: StaticImageData;
  alt: string;
  position: string;
  /** "light" banners carry ivory text over dark photography;
   *  "dark" banners carry espresso text over light photography. */
  theme: "light" | "dark";
}

// The three brand ideas of Made to Be Yours — tradition, personal
// expression and memorable moments. Cards link to the Our Story page
// or the complete catalogue; occasion shopping lives in the separate
// Explore Our Collections section above.
const COLLECTIONS: EditorialCollection[] = [
  {
    title: "Celebrate Tradition",
    description:
      "Rooted in the beauty of Indian aesthetics, our jewellery celebrates the traditions, artistry and timeless elegance that make every piece special.",
    cta: "Explore the Story",
    href: "/our-story",
    image: traditionImage,
    alt: "Close-up of a gold-tone fan-shaped temple pendant necklace with ruby-tone stones and bead drops",
    position: "object-[50%_45%]",
    theme: "light",
  },
  {
    title: "Express Yourself",
    description:
      "Your style is your signature. Discover jewellery that lets you express your individuality and wear what feels uniquely you.",
    cta: "Find Your Style",
    href: "/collections/all",
    image: expressImage,
    alt: "Woman wearing a multi-strand pearl and bead necklace with a large oval pendant and jhumka earrings against an ivory saree",
    position: "object-[50%_38%]",
    theme: "light",
  },
  {
    title: "Make It Memorable",
    description:
      "From meaningful celebrations to unforgettable milestones, let jewellery become part of the moments you cherish forever.",
    cta: "Explore Jewellery",
    href: "/collections/all",
    image: memorableImage,
    alt: "Bride wearing elaborate gold-tone bridal jewellery with matching earrings and a maang tikka",
    position: "object-[50%_32%]",
    theme: "light",
  },
];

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
  const reduceMotion = useReducedMotion();
  const dark = collection.theme === "dark";

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay: reduceMotion ? 0 : index * 0.12,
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
          className={`object-cover ${collection.position} transition-transform duration-700 ease-out group-focus-within:scale-[1.03] motion-safe:group-hover:scale-[1.03]`}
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
                  {collection.cta}
                </span>
              </div>
            </div>
          </div>
        </div>

        <Link
          href={collection.href}
          aria-label={`${collection.cta}: ${collection.title}`}
          className="absolute inset-0 z-10"
        />
      </article>
    </motion.li>
  );
}

/**
 * "Go on. Indulge." — brand storytelling: a philosophy split banner
 * plus three editorial banners for the house ideas (Celebrate
 * Tradition / Express Yourself / Make It Memorable) with bottom-aligned
 * copy and individual CTAs. Desktop: three equal banners in a row;
 * tablet: horizontal scroll row; mobile: stacked full-width columns.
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

        {/* Philosophy banner — centred brand text, no image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="mt-10 overflow-hidden rounded-xl bg-espresso px-6 py-14 text-center lg:px-12 lg:py-20"
        >
          <div className="mx-auto max-w-[640px]">
            <span className="inline-flex rounded-full border border-champagne/50 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-champagne uppercase">
              Our Philosophy
            </span>
            <h3 className="mt-5 font-display text-[36px] leading-[1.1] text-ivory lg:text-[44px]">
              More Than Jewellery. A Part of Your Identity.
            </h3>
            <p className="mx-auto mt-4 max-w-[560px] text-[13.5px] leading-[1.85] text-champagne/90">
              At House of Nooranaa, we believe jewellery is more than something
              you wear. It&apos;s a reflection of who you are, a celebration of
              your individuality and a part of the moments that make life
              special.
            </p>
            <div className="mt-8">
              <Link
                href="/our-story"
                className="inline-flex items-center justify-center rounded-full bg-ivory px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase transition-colors duration-300 hover:bg-champagne"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </motion.div>

        <ul
          data-lenis-prevent
          className="mt-10 grid grid-cols-1 gap-5 md:flex md:snap-x md:[scrollbar-width:none] md:gap-4 md:overflow-x-auto md:pb-2 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 md:[&::-webkit-scrollbar]:hidden"
          aria-label="Brand storytelling"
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
