"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import {
  cartSubtotalMinor,
  formatMoneyMinor,
  unitPriceMinorOf,
} from "@/lib/checkout";
import { useMounted } from "@/lib/useMounted";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { ROUTES } from "@/lib/navigation";
import { useShopStore, cartCount } from "@/stores/useShopStore";

export function ShoppingBagContent() {
  const items = useShopStore((s) => s.cartItems);
  const setCartQuantity = useShopStore((s) => s.setCartQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);
  const mounted = useMounted();

  const subtotal = cartSubtotalMinor(items);
  const count = cartCount(items);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-6 md:py-16 lg:px-10">
      <p className="text-[11px] font-medium tracking-[0.2em] text-bronze uppercase">
        House of Nooranaa
      </p>
      <h1 className="mt-3 font-display text-4xl text-espresso md:text-5xl">
        Shopping Bag
        {mounted && count > 0 && (
          <span className="text-bronze"> ({count})</span>
        )}
      </h1>

      {!mounted ? (
        <p className="mt-10 text-[13px] text-bronze">Loading your bag…</p>
      ) : items.length === 0 ? (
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
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div>
            <ul className="divide-y divide-champagne/60">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.id);
                const unit = unitPriceMinorOf(item);
                return (
                  <li key={item.id} className="flex gap-4 py-5 sm:gap-5">
                    <Link
                      href={product ? `/products/${product.slug}` : ROUTES.shop}
                      className="relative size-20 shrink-0 overflow-hidden rounded-md bg-beige focus-visible:ring-2 focus-visible:ring-satin-gold focus-visible:outline-none sm:size-24"
                      aria-label={item.name}
                    >
                      {product && (
                        <Image
                          src={product.images[0]}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      )}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          {product ? (
                            <Link
                              href={`/products/${product.slug}`}
                              className="text-[15px] font-medium text-espresso transition-colors hover:text-bronze"
                            >
                              {item.name}
                            </Link>
                          ) : (
                            <p className="text-[15px] font-medium text-espresso">
                              {item.name}
                            </p>
                          )}
                          {item.variant && (
                            <p className="mt-0.5 text-[12px] text-bronze">
                              {item.variant}
                            </p>
                          )}
                          <p className="mt-1 text-[12px] text-bronze">
                            {unit !== undefined
                              ? `${formatMoneyMinor(unit)} each`
                              : "Price on request"}
                          </p>
                        </div>
                        {unit !== undefined && (
                          <p className="shrink-0 text-[15px] font-semibold text-espresso">
                            {formatMoneyMinor(unit * item.quantity)}
                          </p>
                        )}
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-1 rounded-full border border-champagne px-1.5 py-1">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              setCartQuantity(item.id, item.quantity - 1)
                            }
                            className="flex size-7 items-center justify-center rounded-full text-espresso transition-colors hover:bg-beige disabled:opacity-40"
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span
                            aria-label={`Quantity ${item.quantity}`}
                            className="min-w-6 text-center text-[13px] font-medium text-espresso"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() =>
                              setCartQuantity(item.id, item.quantity + 1)
                            }
                            className="flex size-7 items-center justify-center rounded-full text-espresso transition-colors hover:bg-beige"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-bronze uppercase transition-colors hover:text-espresso"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link
              href={ROUTES.shop}
              className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors hover:text-bronze"
            >
              <ArrowRight className="size-4 rotate-180" aria-hidden="true" />
              Continue Shopping
            </Link>
          </div>

          <div className="space-y-4">
            <OrderSummary items={items} />
            <Link
              href="/checkout/information"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-espresso px-9 py-4 text-[12px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
            >
              Proceed to Checkout
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="text-center text-[11px] leading-relaxed text-bronze">
              Shipping is calculated during checkout. Subtotal{" "}
              {subtotal > 0 ? formatMoneyMinor(subtotal) : "on request"} ·{" "}
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
