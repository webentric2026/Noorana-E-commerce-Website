"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { ROUTES } from "@/lib/navigation";
import { cartCount, useShopStore } from "@/stores/useShopStore";

function formatMinor(minor: number, currency?: string): string {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currency ?? "INR",
    }).format(minor / 100);
  } catch {
    return `${minor / 100}`;
  }
}

/**
 * Shopping bag drawer. Opens from the header bag icon; shows line items,
 * quantity controls and totals when the catalogue provides prices.
 */
export function CartDrawer() {
  const open = useShopStore((s) => s.cartOpen);
  const setOpen = useShopStore((s) => s.setCartOpen);
  const items = useShopStore((s) => s.cartItems);
  const setCartQuantity = useShopStore((s) => s.setCartQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);

  const count = cartCount(items);
  const subtotalMinor = items.reduce(
    (sum, item) => sum + (item.unitPriceMinor ?? 0) * item.quantity,
    0,
  );
  const currency = items.find((i) => i.currency)?.currency;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-espresso/40 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <DialogPrimitive.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[min(420px,94vw)] flex-col bg-ivory shadow-[-24px_0_48px_-24px_rgba(48,42,37,0.35)] data-[state=closed]:animate-drawer-out-right data-[state=open]:animate-drawer-in-right"
        >
          <div className="flex items-center justify-between border-b border-champagne/60 px-6 py-5">
            <DialogPrimitive.Title className="text-[11px] font-medium tracking-[0.14em] text-espresso uppercase">
              Shopping Bag{count > 0 ? ` (${count})` : ""}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                aria-label="Close shopping bag"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors duration-200 hover:text-bronze"
              >
                <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </DialogPrimitive.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <ShoppingBag
                className="size-8 text-champagne"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <p className="mt-5 font-display text-2xl text-espresso">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm leading-relaxed text-bronze">
                Discover pieces crafted to be worn every day and kept for years.
              </p>
              <Link
                href="/collections/all"
                onClick={() => setOpen(false)}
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
              <ul className="flex-1 divide-y divide-champagne/50 overflow-y-auto px-6">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-4 py-5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-espresso">{item.name}</p>
                      {item.variant && (
                        <p className="mt-0.5 text-xs text-bronze">
                          {item.variant}
                        </p>
                      )}
                      <div className="mt-3 inline-flex items-center gap-3 rounded-full border border-champagne px-2 py-1">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() =>
                            setCartQuantity(item.id, item.quantity - 1)
                          }
                          className="inline-flex size-6 cursor-pointer items-center justify-center text-espresso transition-colors hover:text-bronze"
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-4 text-center text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() =>
                            setCartQuantity(item.id, item.quantity + 1)
                          }
                          className="inline-flex size-6 cursor-pointer items-center justify-center text-espresso transition-colors hover:text-bronze"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      {item.unitPriceMinor !== undefined && (
                        <p className="text-[15px] font-semibold text-espresso">
                          {formatMinor(
                            item.unitPriceMinor * item.quantity,
                            item.currency,
                          )}
                        </p>
                      )}
                      <button
                        type="button"
                        aria-label={`Remove ${item.name} from bag`}
                        onClick={() => removeFromCart(item.id)}
                        className="inline-flex cursor-pointer items-center gap-1 text-[11px] tracking-[0.04em] text-bronze uppercase transition-colors duration-200 hover:text-espresso"
                      >
                        <Trash2
                          className="size-3.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-champagne/60 px-6 py-6">
                {subtotalMinor > 0 && (
                  <div className="mb-5 flex items-center justify-between text-sm">
                    <span className="text-bronze">Subtotal</span>
                    <span className="text-[16px] font-semibold text-espresso">
                      {formatMinor(subtotalMinor, currency)}
                    </span>
                  </div>
                )}
                <Link
                  href={ROUTES.cart}
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-[12px] font-medium tracking-[0.06em] text-ivory uppercase transition-colors duration-200 hover:bg-bronze"
                >
                  View Bag
                  <ArrowRight
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/collections/all"
                  onClick={() => setOpen(false)}
                  className="mt-3 block text-center text-[11px] tracking-[0.06em] text-bronze uppercase transition-colors duration-200 hover:text-espresso"
                >
                  Continue shopping
                </Link>
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
