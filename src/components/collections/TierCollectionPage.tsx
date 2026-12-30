"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ROUTES } from "@/lib/navigation";

export type TierCollectionSlug =
  "festive" | "wedding" | "semi-bridal-bridesmaid" | "bridal";

interface TierConfig {
  label: string;
  eyebrow: string;
  heading: string;
  description: string;
  /** Product ids in display order (lightest → most statement). */
  productIds: string[];
  heroProductId?: string;
}

const TIER_CONFIG: Record<TierCollectionSlug, TierConfig> = {
  festive: {
    label: "Festive",
    eyebrow: "Festive & Wedding Wear",
    heading: "Festive",
    description:
      "Light to statement festive pieces for festivals, family functions, wedding guests and special occasions.",
    productIds: ["product-2", "product-4", "product-1", "product-3"],
  },
  wedding: {
    label: "Wedding",
    eyebrow: "Festive & Wedding Wear",
    heading: "Wedding",
    description:
      "Wedding guest to bridesmaid dressing — festive favourites and elevated semi-bridal pieces for the celebrations around the day.",
    productIds: [
      "product-2",
      "product-4",
      "product-1",
      "product-3",
      "product-5",
      "product-6",
    ],
  },
  "semi-bridal-bridesmaid": {
    label: "Semi Bridal & Bridesmaid",
    eyebrow: "Festive & Wedding Wear",
    heading: "Semi Bridal & Bridesmaid",
    description:
      "Elevated occasion wear for bridesmaids, engagements and pre-wedding celebrations.",
    productIds: ["product-5", "product-6"],
  },
  bridal: {
    label: "Bridal",
    eyebrow: "Festive & Wedding Wear",
    heading: "Bridal",
    description:
      "Our bridal hero — the elephant choker set with maang tikka, made for the bride's most special moments.",
    productIds: ["product-7"],
    heroProductId: "product-7",
  },
};

/**
 * Dedicated page for one Festive & Wedding Wear tier. The bridal tier
 * leads with the editorial hero presentation of the elephant choker
 * set; every tier closes with its product grid and a route into
 * All Jewellery.
 */
export function TierCollectionPage({ slug }: { slug: TierCollectionSlug }) {
  const config = TIER_CONFIG[slug];
  const products = config.productIds
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const hero = config.heroProductId
    ? getProductBySlug("elephant-choker-bridal-set")
    : undefined;

  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 pt-8 pb-16 sm:px-8 lg:px-12 lg:pt-10 lg:pb-20">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.08em] text-bronze uppercase">
          <li>
            <Link
              href={ROUTES.home}
              className="transition-colors hover:text-espresso"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3" />
          </li>
          <li>
            <Link
              href="/collections/festive-wedding-wear"
              className="transition-colors hover:text-espresso"
            >
              Festive &amp; Wedding Wear
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3" />
          </li>
          <li aria-current="page" className="font-medium text-espresso">
            {config.label}
          </li>
        </ol>
      </nav>

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto mt-8 max-w-[620px] text-center"
      >
        <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
          {config.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-[44px] leading-[1.05] text-espresso lg:text-[54px]">
          {config.heading}
        </h1>
        <p className="mt-4 text-[13.5px] leading-[1.85] text-espresso/75">
          {config.description}
        </p>
        <p className="mt-3 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
          Showing {products.length}{" "}
          {products.length === 1 ? "product" : "products"}
        </p>
      </motion.header>

      {hero && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="mt-12 grid overflow-hidden rounded-xl lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] bg-beige lg:aspect-auto lg:h-full">
            <Image
              src={hero.images[0]}
              alt={`${hero.name} worn by the bride, with maang tikka`}
              fill
              priority
              quality={90}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <div className="flex flex-col justify-center bg-espresso p-8 lg:p-12">
            <span className="inline-flex w-fit rounded-full border border-satin-gold/60 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-satin-gold uppercase">
              Bridal Exclusive
            </span>
            <h2 className="mt-5 font-display text-[38px] leading-[1.1] text-ivory lg:text-[44px]">
              {hero.name}
            </h2>
            <p className="mt-4 max-w-[440px] text-[13.5px] leading-[1.85] text-champagne/90">
              {hero.description}
            </p>
            <div className="mt-8">
              <Link
                href={`/products/${hero.slug}`}
                className="inline-flex items-center justify-center rounded-full bg-ivory px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase transition-colors duration-300 hover:bg-champagne"
              >
                View the Bridal Set
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      <ul
        className={
          products.length <= 2
            ? "mx-auto mt-12 grid max-w-[680px] grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5"
            : "mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-4"
        }
      >
        {products.map((product) => (
          <li key={product.id} className="h-full">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      <div className="mt-12 text-center">
        <Link
          href="/collections/all"
          className="inline-flex items-center justify-center rounded-full bg-espresso px-9 py-4 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
        >
          Explore All Jewellery
        </Link>
      </div>
    </div>
  );
}
