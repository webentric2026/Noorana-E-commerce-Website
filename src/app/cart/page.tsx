"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { SimplePage } from "@/components/SimplePage";
import { ROUTES } from "@/lib/navigation";
import { useShopStore } from "@/stores/useShopStore";

export default function CartPage() {
  const items = useShopStore((s) => s.cartItems);

  return (
    <SimplePage eyebrow="House of Nooranaa" title="Shopping Bag">
      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-16 text-center">
          <ShoppingBag
            className="mx-auto size-8 text-champagne"
            strokeWidth={1.25}
            aria-hidden="true"
          />
          <p className="mt-5 font-display text-2xl text-espresso">
            Your bag is empty
          </p>
          <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-espresso/75">
            Discover pieces crafted to be worn every day and kept for years.
          </p>
          <Link
            href={ROUTES.shop}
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
        <ul className="mt-8 max-w-2xl divide-y divide-champagne/60">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between py-4"
            >
              <span className="text-[15px] text-espresso">
                {item.name}
                {item.variant ? (
                  <span className="text-bronze"> · {item.variant}</span>
                ) : null}
              </span>
              <span className="text-sm text-bronze">Qty {item.quantity}</span>
            </li>
          ))}
        </ul>
      )}
    </SimplePage>
  );
}
