"use client";

import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import {
  DDU_DISCLOSURE,
  cartSubtotalMinor,
  formatMoneyMinor,
  unitPriceMinorOf,
} from "@/lib/checkout";
import type { CartItem } from "@/stores/useShopStore";

/**
 * Persistent order summary shown throughout checkout. Amounts are
 * display values from the browser cart; in production the server must
 * recompute them authoritatively before any payment is initiated.
 */
export function OrderSummary({
  items,
  shippingMinor = null,
  country,
}: {
  items: CartItem[];
  shippingMinor?: number | null;
  country?: string;
}) {
  const subtotal = cartSubtotalMinor(items);
  const total = subtotal + (shippingMinor ?? 0);
  const hasUnpricedItems = items.some(
    (item) => unitPriceMinorOf(item) === undefined,
  );

  return (
    <aside
      aria-label="Order summary"
      className="h-fit rounded-2xl border border-champagne/70 bg-beige/30 p-6 lg:sticky lg:top-44"
    >
      <h2 className="font-display text-[24px] leading-none text-espresso">
        Order Summary
      </h2>

      {items.length === 0 ? (
        <p className="mt-4 text-[13px] text-espresso/70">Your bag is empty.</p>
      ) : (
        <ul className="mt-5 space-y-4">
          {items.map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.id);
            const unit = unitPriceMinorOf(item);
            return (
              <li key={item.id} className="flex items-center gap-3">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-md bg-beige">
                  {product && (
                    <Image
                      src={product.images[0]}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-espresso">
                    {item.name}
                  </span>
                  {item.variant && (
                    <span className="block text-[11px] text-bronze">
                      {item.variant}
                    </span>
                  )}
                  <span className="block text-[11px] text-bronze">
                    Qty {item.quantity}
                  </span>
                </span>
                <span className="shrink-0 text-[13px] font-medium text-espresso">
                  {unit !== undefined
                    ? formatMoneyMinor(unit * item.quantity)
                    : "—"}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <dl className="mt-6 space-y-2.5 border-t border-champagne/70 pt-5 text-[13px]">
        <div className="flex items-center justify-between">
          <dt className="text-espresso/80">Subtotal</dt>
          <dd className="font-medium text-espresso">
            {hasUnpricedItems && subtotal === 0
              ? "Price on request"
              : formatMoneyMinor(subtotal)}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-espresso/80">Shipping</dt>
          <dd className="font-medium text-espresso">
            {shippingMinor === null
              ? "Calculated at shipping step"
              : formatMoneyMinor(shippingMinor)}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-champagne/70 pt-3 text-[15px]">
          <dt className="font-medium text-espresso">Total</dt>
          <dd className="font-semibold text-espresso">
            {hasUnpricedItems && total === 0
              ? "Price on request"
              : formatMoneyMinor(total)}
          </dd>
        </div>
      </dl>

      {country && country !== "IN" && (
        <p className="mt-4 text-[11px] leading-relaxed text-bronze">
          {DDU_DISCLOSURE}
        </p>
      )}
    </aside>
  );
}
