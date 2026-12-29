"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { SimplePage } from "@/components/SimplePage";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/data/products";
import { useShopStore } from "@/stores/useShopStore";

export default function WishlistPage() {
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const saved = PRODUCTS.filter((product) => wishlistIds.includes(product.id));

  return (
    <SimplePage eyebrow="Saved pieces" title="Wishlist">
      {wishlistIds.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-16 text-center">
          <Heart
            className="mx-auto size-8 text-champagne"
            strokeWidth={1.25}
            aria-hidden="true"
          />
          <p className="mt-5 font-display text-2xl text-espresso">
            Nothing saved yet
          </p>
          <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-espresso/75">
            Tap the heart on any product to save it here for later.
          </p>
          <Link
            href="/collections/all"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-[12px] font-medium tracking-[0.06em] text-ivory uppercase transition-colors duration-200 hover:bg-bronze"
          >
            Continue Shopping
            <ArrowRight
              className="size-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-8 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
            Showing {saved.length} {saved.length === 1 ? "product" : "products"}
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {saved.map((product) => (
              <li key={product.id} className="h-full">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      )}
    </SimplePage>
  );
}
