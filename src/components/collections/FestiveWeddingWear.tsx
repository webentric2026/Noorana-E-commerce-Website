"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { getFestiveProducts, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ROUTES } from "@/lib/navigation";

function byId(id: string) {
  return PRODUCTS.find((product) => product.id === id);
}

/**
 * Festive & Wedding Wear occasion collection: a bridal hero presentation
 * of the elephant choker set, followed by the three occasion tiers —
 * Festive (products 1–4, lightest to most statement), Semi-Bridal &
 * Bridesmaid (5–6) and Bridal / Bride Only (7).
 */
export function FestiveWeddingWear() {
  const hero = byId("product-7");
  const tier1Ids = ["product-2", "product-4", "product-1", "product-3"];
  const tier1 = tier1Ids
    .map((id) => byId(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const tier2 = getFestiveProducts().filter(
    (product) => product.occasionTier === "semi-bridal",
  );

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
              href="/collections/all"
              className="transition-colors hover:text-espresso"
            >
              Jewellery
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3" />
          </li>
          <li aria-current="page" className="font-medium text-espresso">
            Festive &amp; Wedding Wear
          </li>
        </ol>
      </nav>

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto mt-8 max-w-[640px] text-center"
      >
        <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
          The Occasion Collection
        </p>
        <h1 className="mt-3 font-display text-[44px] leading-[1.05] text-espresso lg:text-[56px]">
          Festive &amp; Wedding Wear
        </h1>
        <p className="mt-4 text-[13.5px] leading-[1.85] text-espresso/75">
          Discover festive, semi-bridal and bridal jewellery at House of
          Nooranaa, featuring distinctive Indian designs for special occasions.
        </p>
      </motion.header>

      {/* Bridal hero — product 7 */}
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
                className="inline-flex items-center justify-center rounded-full bg-ivory px-8 py-3.5 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase transition-colors duration-300 hover:bg-champagne"
              >
                View the Bridal Set
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tier 1 — Festive */}
      <section
        id="festive-tier"
        aria-labelledby="festive-tier-heading"
        className="mt-16 scroll-mt-36 lg:mt-20"
      >
        <div className="mx-auto max-w-[560px] text-center">
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Tier 01
          </p>
          <h2
            id="festive-tier-heading"
            className="mt-3 font-display text-[36px] leading-[1.1] text-espresso lg:text-[42px]"
          >
            Festive &amp; Wedding Wear
          </h2>
          <p className="mt-3 text-[13px] leading-[1.8] text-espresso/75">
            Light to statement festive wear for festivals, family functions,
            wedding guests and special occasions.
          </p>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {tier1.map((product) => (
            <li key={product.id} className="h-full">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      {/* Tier 2 — Semi-Bridal & Bridesmaid */}
      <section
        id="semi-bridal"
        aria-labelledby="semi-bridal-heading"
        className="mt-16 scroll-mt-36 lg:mt-20"
      >
        <div className="mx-auto max-w-[560px] text-center">
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Tier 02
          </p>
          <h2
            id="semi-bridal-heading"
            className="mt-3 font-display text-[36px] leading-[1.1] text-espresso lg:text-[42px]"
          >
            Semi-Bridal &amp; <em className="italic">Bridesmaid</em>
          </h2>
          <p className="mt-3 text-[13px] leading-[1.8] text-espresso/75">
            Elevated occasion wear for bridesmaids, wedding celebrations,
            engagements and pre-wedding functions.
          </p>
        </div>
        <ul className="mx-auto mt-9 grid max-w-[640px] grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5">
          {tier2.map((product) => (
            <li key={product.id} className="h-full">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      {/* Tier 3 — Bridal / Bride Only */}
      <section
        id="bridal-tier"
        aria-labelledby="bridal-tier-heading"
        className="mt-16 scroll-mt-36 lg:mt-20"
      >
        <div className="mx-auto max-w-[560px] text-center">
          <p className="text-[10px] font-medium tracking-[0.24em] text-satin-gold uppercase sm:text-[11px]">
            Tier 03
          </p>
          <h2
            id="bridal-tier-heading"
            className="mt-3 font-display text-[36px] leading-[1.1] text-espresso lg:text-[42px]"
          >
            Bridal / <em className="italic">Bride Only</em>
          </h2>
          <p className="mt-3 text-[13px] leading-[1.8] text-espresso/75">
            Our bridal hero — the elephant choker set with maang tikka, made for
            the bride&apos;s most special moments.
          </p>
        </div>
        {hero && (
          <div className="mx-auto mt-9 max-w-[340px]">
            <ProductCard product={hero} />
          </div>
        )}
      </section>
    </div>
  );
}
