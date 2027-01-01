"use client";

import Link from "next/link";
import { AccountLayout } from "@/components/account/AccountLayout";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/data/products";
import { useShopStore } from "@/stores/useShopStore";
import { useMounted } from "@/lib/useMounted";

export function AccountWishlist() {
  const mounted = useMounted();
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const saved = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <AccountLayout active="wishlist">
      <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
        Your Account
      </p>
      <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
        My Wishlist
      </h1>
      <p className="mt-3 text-[13.5px] text-espresso/75">
        Your favourite pieces, saved for later.
      </p>

      {!mounted ? (
        <p className="mt-10 text-[13px] text-bronze">Loading your wishlist…</p>
      ) : saved.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-14 text-center">
          <h2 className="font-display text-3xl text-espresso">
            Nothing Saved Just Yet
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-espresso/75">
            Keep the pieces you love close by adding them to your wishlist.
          </p>
          <Link
            href="/collections/all"
            className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Discover Jewellery
          </Link>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 lg:grid-cols-3">
          {saved.map((product) => (
            <li key={product.id} className="h-full">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </AccountLayout>
  );
}
