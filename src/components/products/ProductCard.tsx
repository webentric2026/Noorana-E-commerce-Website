"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { CATEGORY_META, formatINR, type Product } from "@/data/products";
import { useShopStore } from "@/stores/useShopStore";

/**
 * Reusable product card: 4:5 photograph (linking to the product page),
 * wishlist heart, name, price (only when verified pricing exists —
 * never ₹0 or invented figures), discount when genuine, and a
 * quick Add to Bag action.
 */
export function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const addToCart = useShopStore((s) => s.addToCart);
  const setCartOpen = useShopStore((s) => s.setCartOpen);

  const saved = wishlistIds.includes(product.id);
  const discount =
    product.priceINR !== null &&
    product.compareAtPriceINR !== null &&
    product.compareAtPriceINR > product.priceINR
      ? Math.round((1 - product.priceINR / product.compareAtPriceINR) * 100)
      : null;

  const handleAddToBag = () => {
    addToCart({
      id: product.id,
      name: product.name,
      unitPriceMinor:
        product.priceINR !== null ? product.priceINR * 100 : undefined,
      currency: product.priceINR !== null ? "INR" : undefined,
    });
    setCartOpen(true);
  };

  const focalScale = (product.imageScale ?? 1) * (hovered ? 1.03 : 1);

  return (
    <article
      className="group flex h-full flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative">
        <Link
          href={`/products/${product.slug}`}
          aria-label={product.name}
          className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-beige"
        >
          {/* Focal zoom: scale around the jewellery itself so every
              product fills its frame consistently (uniform scale only,
              never distorted). Hover adds a further gentle 1.03. */}
          <div
            className="absolute inset-0 transition-transform duration-700 ease-out"
            style={{
              transform: `scale(${focalScale})`,
              transformOrigin: product.imageOrigin ?? "50% 50%",
            }}
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              quality={88}
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 300px"
              className="object-cover"
            />
          </div>
        </Link>

        {(product.badge ||
          product.isNew ||
          product.isBestSeller ||
          discount !== null) && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-espresso px-2.5 py-1 text-[9px] font-semibold tracking-[0.12em] text-ivory uppercase">
            {product.badge ??
              (product.isBestSeller
                ? "Bestseller"
                : product.isNew
                  ? "New"
                  : discount !== null
                    ? `-${discount}%`
                    : "")}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-sm backdrop-blur-sm transition-colors duration-200 hover:bg-ivory"
        >
          <Heart
            className="size-[17px]"
            strokeWidth={1.5}
            fill={saved ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-0.5 pt-3.5">
        <p className="text-[9px] font-medium tracking-[0.18em] text-bronze uppercase">
          {CATEGORY_META[product.mainCategory].label}
        </p>
        <h3 className="mt-1.5 line-clamp-2 min-h-[42px] text-[15px] leading-snug font-medium text-espresso">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors duration-200 hover:text-bronze"
          >
            {product.name}
          </Link>
        </h3>

        {product.priceINR !== null && (
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[17px] leading-none font-semibold text-espresso">
              {formatINR(product.priceINR)}
            </span>
            {product.compareAtPriceINR !== null &&
              product.compareAtPriceINR > product.priceINR && (
                <>
                  <span className="text-[13px] text-bronze line-through">
                    {formatINR(product.compareAtPriceINR)}
                  </span>
                  {discount !== null && (
                    <span className="text-[12px] font-semibold text-satin-gold">
                      {discount}% off
                    </span>
                  )}
                </>
              )}
          </p>
        )}

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleAddToBag}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-espresso px-4 text-[10px] font-semibold tracking-[0.14em] text-espresso uppercase transition-colors duration-300 hover:bg-espresso hover:text-ivory"
          >
            <ShoppingBag
              className="size-3.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}
