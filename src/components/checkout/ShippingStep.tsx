"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  DDU_DISCLOSURE,
  countryName,
  formatMoneyMinor,
  isDemoCheckoutEnabled,
  isInformationComplete,
  shippingMethodsFor,
} from "@/lib/checkout";
import { CheckoutProgress } from "@/components/checkout/CheckoutProgress";
import { DemoNotice } from "@/components/checkout/CheckoutProgress";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { useShopStore } from "@/stores/useShopStore";
import { useMounted } from "@/lib/useMounted";
import { cn } from "@/lib/utils";

export function ShippingStep() {
  const router = useRouter();
  const items = useShopStore((s) => s.cartItems);
  const contact = useCheckoutStore((s) => s.contact);
  const address = useCheckoutStore((s) => s.address);
  const shippingMethodId = useCheckoutStore((s) => s.shippingMethodId);
  const setShippingMethodId = useCheckoutStore((s) => s.setShippingMethodId);
  const mounted = useMounted();

  const informationComplete = isInformationComplete(contact, address);

  useEffect(() => {
    if (!mounted) return;
    if (items.length === 0) router.replace("/cart");
    else if (!informationComplete) router.replace("/checkout/information");
  }, [mounted, items.length, informationComplete, router]);

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-6 lg:px-10">
        <p className="text-[13px] text-bronze">Loading checkout…</p>
      </div>
    );
  }
  if (items.length === 0 || !informationComplete) return null;

  const methods = shippingMethodsFor(address.country);
  const selected = methods.find((m) => m.id === shippingMethodId) ?? null;
  const demo = isDemoCheckoutEnabled();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-6 md:py-14 lg:px-10">
      <Link
        href="/checkout/information"
        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase transition-colors hover:text-espresso"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to Information
      </Link>

      <div className="mt-6">
        <CheckoutProgress
          current={1}
          informationComplete={informationComplete}
          shippingSelected={selected !== null}
        />
      </div>

      <h1 className="mt-10 font-display text-4xl text-espresso md:text-5xl">
        Shipping
      </h1>

      {demo && (
        <div className="mt-6 max-w-[720px]">
          <DemoNotice>
            Shipping charges below are simulated for frontend testing. Real
            carrier rates and delivery timelines are not yet configured.
          </DemoNotice>
        </div>
      )}

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
        <div>
          <section aria-labelledby="ship-to-heading">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="ship-to-heading"
                className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase"
              >
                Deliver To
              </h2>
              <Link
                href="/checkout/information"
                className="text-[12px] font-medium text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
              >
                Edit
              </Link>
            </div>
            <address className="mt-3 text-[14px] leading-relaxed text-espresso/85 not-italic">
              <span className="font-medium text-espresso">{contact.name}</span>
              <br />
              {address.address1}
              {address.address2 ? `, ${address.address2}` : ""}
              <br />
              {address.city}, {address.state} {address.postalCode},{" "}
              {countryName(address.country)}
              <br />
              <span className="text-bronze">
                {contact.email} · {contact.phone}
              </span>
            </address>
          </section>

          <section aria-labelledby="ship-method-heading" className="mt-10">
            <h2
              id="ship-method-heading"
              className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase"
            >
              Shipping Method
            </h2>
            {methods.length === 0 ? (
              <p className="mt-4 rounded-md border border-champagne bg-beige/40 px-5 py-4 text-[13px] leading-relaxed text-espresso/80">
                No shipping method is available for{" "}
                {countryName(address.country)} yet. Please choose another
                delivery country or contact us at hello@nooranaa.com.
              </p>
            ) : (
              <div
                className="mt-4 space-y-3"
                role="radiogroup"
                aria-label="Shipping method"
              >
                {methods.map((method) => {
                  const isSelected = selected?.id === method.id;
                  return (
                    <label
                      key={method.id}
                      className={cn(
                        "flex cursor-pointer items-center gap-4 rounded-md border px-5 py-4 transition-colors duration-200",
                        isSelected
                          ? "border-satin-gold bg-beige/50"
                          : "border-champagne hover:border-bronze/60",
                      )}
                    >
                      <input
                        type="radio"
                        name="shipping-method"
                        value={method.id}
                        checked={isSelected}
                        onChange={() => setShippingMethodId(method.id)}
                        className="size-4 shrink-0 accent-[#79664E]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] font-medium text-espresso">
                          {method.name}
                        </span>
                        <span className="block text-[12px] text-bronze">
                          {method.description}
                        </span>
                      </span>
                      <span className="shrink-0 text-[14px] font-semibold text-espresso">
                        {formatMoneyMinor(method.priceMinor)}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}

            {address.country !== "IN" && (
              <p className="mt-4 max-w-[560px] text-[12px] leading-relaxed text-bronze">
                {DDU_DISCLOSURE}
              </p>
            )}

            <button
              type="button"
              disabled={!selected}
              onClick={() => router.push("/checkout/payment")}
              className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-espresso px-10 py-4 text-[12px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Continue to Payment
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            {!selected && methods.length > 0 && (
              <p className="mt-3 text-[12px] text-bronze">
                Please select a shipping method to continue.
              </p>
            )}
          </section>
        </div>

        <OrderSummary
          items={items}
          shippingMinor={selected?.priceMinor ?? null}
          country={address.country}
        />
      </div>
    </div>
  );
}
