"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { countryName, formatMoneyMinor } from "@/lib/checkout";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { useMounted } from "@/lib/useMounted";
import { cn } from "@/lib/utils";

const STATUS_STEPS = [
  "Order Placed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
] as const;

const labelClass =
  "block text-[12px] font-medium tracking-[0.04em] text-espresso/80";
const inputClass =
  "mt-1 w-full border-b border-bronze/40 bg-transparent py-2.5 text-[15px] text-espresso transition-colors duration-200 outline-none placeholder:text-espresso/35 hover:border-bronze/70 focus:border-satin-gold";

type LookupState =
  { status: "idle" } | { status: "searched"; invalid: boolean };

export function TrackOrder() {
  const searchParams = useSearchParams();
  const orders = useCheckoutStore((s) => s.orders);
  const mounted = useMounted();
  const [orderRef, setOrderRef] = useState(
    () => searchParams.get("orderId") ?? "",
  );
  const [accessToken, setAccessToken] = useState(
    () => searchParams.get("token") ?? "",
  );
  const [lookup, setLookup] = useState<LookupState>(() => {
    const ref = searchParams.get("orderId");
    const token = searchParams.get("token");
    return ref && token
      ? { status: "searched", invalid: false }
      : { status: "idle" };
  });

  const order = useMemo(() => {
    if (lookup.status !== "searched") return undefined;
    const ref = orderRef.trim().toLowerCase();
    return orders.find(
      (o) => o.id.toLowerCase() === ref && o.accessToken === accessToken.trim(),
    );
  }, [lookup, orderRef, accessToken, orders]);

  const invalid = lookup.status === "searched" && !order;

  return (
    <div className="mx-auto w-full max-w-[900px] px-5 py-12 sm:px-6 md:py-16 lg:px-10">
      <p className="text-[11px] font-medium tracking-[0.2em] text-bronze uppercase">
        Guest Order Tracking
      </p>
      <h1 className="mt-3 font-display text-4xl text-espresso md:text-5xl">
        Track Your Order
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso/75">
        No account needed. Enter the order reference and the access token from
        your order confirmation to view your order status.
      </p>

      <form
        className="mt-10 max-w-[560px] space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          setLookup({ status: "searched", invalid: false });
        }}
        noValidate
      >
        <div>
          <label htmlFor="track-ref" className={labelClass}>
            Order Reference
            <span aria-hidden="true" className="text-satin-gold">
              *
            </span>
          </label>
          <input
            id="track-ref"
            type="text"
            value={orderRef}
            onChange={(e) => setOrderRef(e.target.value)}
            placeholder="e.g. DEMO-000000-XXXX"
            aria-required="true"
            autoComplete="off"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="track-token" className={labelClass}>
            Access Token
            <span aria-hidden="true" className="text-satin-gold">
              *
            </span>
          </label>
          <input
            id="track-token"
            type="text"
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
            placeholder="Token from your confirmation"
            aria-required="true"
            autoComplete="off"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
        >
          <PackageSearch className="size-4" aria-hidden="true" />
          View Order Details
        </button>
      </form>

      {invalid && (
        <p
          role="alert"
          className="mt-8 max-w-[560px] rounded-md border border-champagne bg-beige/40 px-5 py-4 text-[13px] leading-relaxed text-espresso/85"
        >
          We couldn&apos;t find an order matching that reference and access
          token. Please check both values from your confirmation and try again —
          for security, orders can&apos;t be looked up by order number alone.
        </p>
      )}

      {order && (
        <section aria-label="Order details" className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-[30px] text-espresso">
              Order {order.id}
            </h2>
            <p className="text-[12px] text-bronze">
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              {order.isDemo ? " · Demo order" : ""}
            </p>
          </div>

          <ol
            aria-label="Order progress"
            className="mt-8 flex items-start justify-between"
          >
            {STATUS_STEPS.map((label, index) => {
              const done = index <= order.statusIndex;
              return (
                <li
                  key={label}
                  className="flex flex-1 flex-col items-center gap-2 text-center last:flex-none"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full border text-[11px] font-semibold",
                      done
                        ? "border-satin-gold bg-ivory text-bronze"
                        : "border-champagne bg-ivory text-bronze/50",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={cn(
                      "max-w-[88px] text-[10px] leading-tight font-medium tracking-[0.04em] uppercase",
                      done ? "text-espresso" : "text-bronze/60",
                    )}
                  >
                    {label}
                  </span>
                  {index < STATUS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -z-10 hidden",
                        index < order.statusIndex
                          ? "bg-satin-gold"
                          : "bg-champagne",
                      )}
                    />
                  )}
                </li>
              );
            })}
          </ol>
          <p className="sr-only" role="status">
            Current status: {STATUS_STEPS[order.statusIndex]}
          </p>

          <dl className="mt-10 rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-3">
            <div className="flex flex-col gap-1 border-b border-champagne/60 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="shrink-0 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
                Payment Status
              </dt>
              <dd className="text-[13.5px] text-espresso capitalize sm:text-right">
                {order.paymentStatus}
                {order.isDemo ? " (Demo)" : ""}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-champagne/60 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="shrink-0 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
                Order Status
              </dt>
              <dd className="text-[13.5px] text-espresso sm:text-right">
                {STATUS_STEPS[order.statusIndex]}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-champagne/60 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="shrink-0 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
                Delivery To
              </dt>
              <dd className="text-[13.5px] leading-relaxed text-espresso sm:text-right">
                {order.contact.name} — {order.address.city},{" "}
                {order.address.state}, {countryName(order.address.country)}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-champagne/60 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="shrink-0 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
                Shipping Method
              </dt>
              <dd className="text-[13.5px] text-espresso sm:text-right">
                {order.shippingMethodName}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="shrink-0 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
                Shipment Tracking
              </dt>
              <dd className="text-[13.5px] text-espresso sm:text-right">
                Not available yet — tracking details will appear here once your
                order ships.
              </dd>
            </div>
          </dl>

          <h3 className="mt-10 font-display text-[24px] text-espresso">
            Items
          </h3>
          <ul className="mt-3 divide-y divide-champagne/60">
            {order.items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between gap-4 py-3"
              >
                <span className="text-[13.5px] text-espresso">
                  {item.name}{" "}
                  <span className="text-bronze">× {item.quantity}</span>
                </span>
                <span className="text-[13.5px] font-medium text-espresso">
                  {formatMoneyMinor(
                    item.unitPriceMinor * item.quantity,
                    order.currency,
                  )}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-right text-[14px] text-espresso">
            Total{" "}
            <span className="font-semibold">
              {formatMoneyMinor(order.totalMinor, order.currency)}
            </span>
          </p>
        </section>
      )}

      {mounted && !order && !invalid && (
        <p className="mt-10 max-w-[560px] text-[13px] leading-relaxed text-bronze">
          Demo orders placed in this browser will appear here after checkout.
          Real orders will be looked up securely through our order system once
          it is connected.
        </p>
      )}

      <p className="mt-10 text-[13px] text-bronze">
        Need help? Contact us at{" "}
        <Link
          href="mailto:hello@nooranaa.com"
          className="text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
        >
          hello@nooranaa.com
        </Link>
      </p>
    </div>
  );
}
