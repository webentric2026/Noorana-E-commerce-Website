"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, RotateCcw } from "lucide-react";
import {
  cartSubtotalMinor,
  countryName,
  createAccessToken,
  createDemoOrderId,
  formatMoneyMinor,
  isDemoCheckoutEnabled,
  isInformationComplete,
  paymentProviderFor,
  shippingMethodsFor,
  unitPriceMinorOf,
  type DemoOrder,
  type PaymentStatus,
} from "@/lib/checkout";
import { CheckoutProgress } from "@/components/checkout/CheckoutProgress";
import { DemoNotice } from "@/components/checkout/CheckoutProgress";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { useShopStore } from "@/stores/useShopStore";
import { useMounted } from "@/lib/useMounted";
import { cn } from "@/lib/utils";

const SCENARIOS: { value: PaymentStatus; label: string }[] = [
  { value: "paid", label: "Successful payment" },
  { value: "pending", label: "Pending confirmation" },
  { value: "failed", label: "Failed payment" },
  { value: "cancelled", label: "Cancelled payment" },
];

export function PaymentStep() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const retryOrderId = searchParams.get("orderId");
  const items = useShopStore((s) => s.cartItems);
  const clearCart = useShopStore((s) => s.clearCart);
  const contact = useCheckoutStore((s) => s.contact);
  const address = useCheckoutStore((s) => s.address);
  const shippingMethodId = useCheckoutStore((s) => s.shippingMethodId);
  const orders = useCheckoutStore((s) => s.orders);
  const addOrder = useCheckoutStore((s) => s.addOrder);
  const setOrderPaymentStatus = useCheckoutStore(
    (s) => s.setOrderPaymentStatus,
  );
  const resetCheckout = useCheckoutStore((s) => s.resetCheckout);
  const resetDemoOrders = useCheckoutStore((s) => s.resetDemoOrders);
  const mounted = useMounted();
  const [scenario, setScenario] = useState<PaymentStatus>("paid");
  const [submitting, setSubmitting] = useState(false);

  const informationComplete = isInformationComplete(contact, address);
  const methods = shippingMethodsFor(address.country);
  const selected = methods.find((m) => m.id === shippingMethodId) ?? null;
  const demoEnabled = isDemoCheckoutEnabled();
  // Retrying a failed/cancelled demo order bypasses the empty-cart
  // guard: the order snapshot, not the (uncleared) bag, is authoritative.
  const retryOrder = retryOrderId
    ? orders.find((o) => o.id === retryOrderId)
    : undefined;

  useEffect(() => {
    // While a demo order is being placed the bag is cleared on
    // success — don't let the empty-cart guard race the confirmation
    // navigation below.
    if (!mounted || submitting) return;
    if (items.length === 0 && !retryOrder) router.replace("/cart");
    else if (!informationComplete) router.replace("/checkout/information");
    else if (!selected) router.replace("/checkout/shipping");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    mounted,
    submitting,
    items.length,
    informationComplete,
    selected?.id,
    router,
  ]);

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-6 lg:px-10">
        <p className="text-[13px] text-bronze">Loading checkout…</p>
      </div>
    );
  }
  if (
    (items.length === 0 && !retryOrder) ||
    !informationComplete ||
    !selected
  ) {
    return null;
  }

  const provider = paymentProviderFor(address.country);
  const providerLabel =
    provider === "razorpay" ? "Razorpay" : "PayPal Business";
  const subtotal = cartSubtotalMinor(items);
  const total = subtotal + selected.priceMinor;

  const placeDemoOrder = async () => {
    if (submitting) return;
    setSubmitting(true);
    // Brief simulated provider round-trip (demo only).
    await new Promise((resolve) => setTimeout(resolve, 500));

    let orderId: string;
    if (retryOrder) {
      orderId = retryOrder.id;
      setOrderPaymentStatus(orderId, scenario);
    } else {
      const order: DemoOrder = {
        id: createDemoOrderId(),
        accessToken: createAccessToken(),
        isDemo: true,
        items: items.map((item) => ({
          productId: item.id,
          name: item.name,
          variant: item.variant,
          quantity: item.quantity,
          unitPriceMinor: unitPriceMinorOf(item) ?? 0,
        })),
        subtotalMinor: subtotal,
        shippingMinor: selected.priceMinor,
        totalMinor: total,
        currency: "INR",
        paymentStatus: scenario,
        paymentProvider: provider,
        statusIndex: 0,
        shippingMethodName: selected.name,
        contact: { ...contact },
        address: { ...address },
        createdAt: new Date().toISOString(),
      };
      orderId = order.id;
      addOrder(order);
    }

    if (scenario === "paid" || scenario === "pending") {
      clearCart();
    }
    router.push(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-6 md:py-14 lg:px-10">
      <Link
        href="/checkout/shipping"
        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase transition-colors hover:text-espresso"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to Shipping
      </Link>

      <div className="mt-6">
        <CheckoutProgress
          current={2}
          informationComplete={informationComplete}
          shippingSelected={selected !== null}
        />
      </div>

      <h1 className="mt-10 font-display text-4xl text-espresso md:text-5xl">
        Payment
      </h1>

      {demoEnabled && (
        <div className="mt-6 max-w-[720px]">
          <DemoNotice>
            No real payment will be taken. Use the testing controls below to
            simulate success, pending, failure or cancellation. Demo orders are
            clearly labelled and stored only in this browser.
          </DemoNotice>
        </div>
      )}

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
        <div className="space-y-10">
          <section aria-labelledby="pay-delivery-heading">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="pay-delivery-heading"
                className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase"
              >
                Delivery Details
              </h2>
              <Link
                href="/checkout/information"
                className="text-[12px] font-medium text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
              >
                Edit
              </Link>
            </div>
            <address className="mt-3 max-w-[520px] text-[14px] leading-relaxed text-espresso/85 not-italic">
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
            <p className="mt-3 text-[13px] text-espresso/80">
              Shipping: {selected.name} ·{" "}
              {formatMoneyMinor(selected.priceMinor)}
            </p>
          </section>

          <section aria-labelledby="pay-method-heading">
            <h2
              id="pay-method-heading"
              className="text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase"
            >
              Payment Method
            </h2>
            <div className="mt-4 max-w-[560px] rounded-md border border-champagne px-5 py-4">
              <p className="text-[15px] font-medium text-espresso">
                {providerLabel}
                {address.country === "IN"
                  ? " — for deliveries within India"
                  : " — for international deliveries"}
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-[12.5px] leading-relaxed text-bronze">
                <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                {demoEnabled
                  ? "Demo payment only — no card details are collected and no charge is made."
                  : "Payments are processed by the provider over a secure connection. Card details are never stored by House of Nooranaa."}
              </p>
            </div>

            {demoEnabled ? (
              <>
                <fieldset className="mt-6 max-w-[560px]">
                  <legend className="text-[12px] font-medium tracking-[0.04em] text-espresso/80">
                    Simulated payment outcome (testing only)
                  </legend>
                  <div
                    className="mt-3 space-y-2"
                    role="radiogroup"
                    aria-label="Simulated payment outcome"
                  >
                    {SCENARIOS.map((option) => (
                      <label
                        key={option.value}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors duration-200",
                          scenario === option.value
                            ? "border-satin-gold bg-beige/50"
                            : "border-champagne hover:border-bronze/60",
                        )}
                      >
                        <input
                          type="radio"
                          name="demo-scenario"
                          value={option.value}
                          checked={scenario === option.value}
                          onChange={() => setScenario(option.value)}
                          className="size-4 shrink-0 accent-[#79664E]"
                        />
                        <span className="text-[13.5px] text-espresso">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={placeDemoOrder}
                  className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-espresso px-10 py-4 text-[12px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitting
                    ? "Processing…"
                    : retryOrder
                      ? "Retry Demo Payment"
                      : "Place Demo Order"}
                </button>

                <div className="mt-10 max-w-[560px] rounded-md border border-dashed border-bronze/50 px-5 py-4">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-bronze uppercase">
                    Demo testing controls
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => clearCart()}
                      className="rounded-full border border-champagne px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-espresso uppercase transition-colors hover:border-bronze"
                    >
                      Reset Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => resetCheckout()}
                      className="rounded-full border border-champagne px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-espresso uppercase transition-colors hover:border-bronze"
                    >
                      Reset Checkout Info
                    </button>
                    <button
                      type="button"
                      onClick={() => resetDemoOrders()}
                      className="rounded-full border border-champagne px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-espresso uppercase transition-colors hover:border-bronze"
                    >
                      Reset Demo Orders
                    </button>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] text-bronze">
                    <RotateCcw className="size-3" aria-hidden="true" />
                    These controls only appear in demo mode and never in the
                    production experience.
                  </p>
                </div>
              </>
            ) : (
              <div className="mt-6 max-w-[560px]">
                <p
                  role="alert"
                  className="rounded-md border border-champagne bg-beige/40 px-5 py-4 text-[13px] leading-relaxed text-espresso/85"
                >
                  Online payment is not available yet. Our {providerLabel}{" "}
                  integration is still being configured — no order has been
                  placed and nothing has been charged. To order in the meantime,
                  please contact us at hello@nooranaa.com or +91 93157 03428.
                </p>
                <button
                  type="button"
                  disabled
                  className="mt-5 inline-flex min-h-[52px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-espresso px-10 py-4 text-[12px] font-medium tracking-[0.08em] text-ivory uppercase opacity-50 sm:w-auto"
                >
                  Payment Not Available Yet
                </button>
              </div>
            )}
          </section>
        </div>

        <OrderSummary
          items={items}
          shippingMinor={selected.priceMinor}
          country={address.country}
        />
      </div>
    </div>
  );
}
