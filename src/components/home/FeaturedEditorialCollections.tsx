"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import statementImage from "@/assets/statement-edit.jpg";
import traditionalImage from "@/assets/traditional-edit.jpg";
import everydayImage from "@/assets/everyday-edit.jpg";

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

// Editorial themes, not technical categories — each links to the most
// relevant existing category/collection route.
const COLLECTIONS: EditorialCollection[] = [
  {
    title: "The Statement Edit",
    description:
      "For the moments that deserve to be remembered. Discover expressive jewellery designs that bring character, colour and elegance to your look.",
    href: "/collections/earrings",
    image: statementImage,
    alt: "Woman wearing large ornate gold statement earrings with red and green stones",
    position: "object-[55%_45%]",
    theme: "light",
  },
  {
    title: "The Traditional Edit",
    description:
      "Inspired by the beauty of Indian jewellery traditions, discover expressive jhumkas and distinctive designs that bring heritage into your style.",
    href: "/collections/festive",
    image: traditionalImage,
    alt: "Woman in a maroon saree wearing traditional gold temple jhumka earrings with pearl drops",
    position: "object-[50%_38%]",
    theme: "light",
  },
  {
    title: "The Everyday Edit",
    description:
      "A little elegance for every day. Explore versatile jewellery pieces that complement your personal style, from everyday moments to special occasions.",
    href: "/collections/everyday",
    image: everydayImage,
    alt: "Woman wearing a delicate gold chain necklace against a soft beige background",
    position: "object-[50%_42%]",
    theme: "dark",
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
