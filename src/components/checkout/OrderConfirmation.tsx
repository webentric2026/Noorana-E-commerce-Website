"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Clock } from "lucide-react";
import { countryName, formatMoneyMinor } from "@/lib/checkout";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { useMounted } from "@/lib/useMounted";

const buttonPrimary =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze";
const buttonSecondary =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige";

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-champagne/60 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <dt className="shrink-0 text-[11px] font-medium tracking-[0.14em] text-bronze uppercase">
        {label}
      </dt>
      <dd className="text-[13.5px] leading-relaxed text-espresso sm:text-right">
        {children}
      </dd>
    </div>
  );
}

export function OrderConfirmation({ orderId }: { orderId: string }) {
  const orders = useCheckoutStore((s) => s.orders);
  const mounted = useMounted();
  const [statusTick, setStatusTick] = useState(0);

  const order = orders.find((o) => o.id === orderId);

  return (
    <div className="mx-auto w-full max-w-[900px] px-5 py-12 sm:px-6 md:py-16 lg:px-10">
      {!mounted ? (
        <p className="text-[13px] text-bronze">Loading your order…</p>
      ) : !order ? (
        <>
          <p className="text-[11px] font-medium tracking-[0.2em] text-bronze uppercase">
            Order Confirmation
          </p>
          <h1 className="mt-3 font-display text-4xl text-espresso md:text-5xl">
            Order Not Found
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso/75">
            We couldn&apos;t find an order matching “{orderId}” in this browser
            session. Demo orders are stored only on the device used to place
            them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collections/all" className={buttonPrimary}>
              Continue Shopping
            </Link>
            <Link href="/track-order" className={buttonSecondary}>
              Track Order
            </Link>
          </div>
        </>
      ) : order.paymentStatus === "pending" ? (
        <>
          <span className="flex size-14 items-center justify-center rounded-full border border-satin-gold text-bronze">
            <Clock className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-6 font-display text-4xl text-espresso md:text-5xl">
            Payment Is Being Confirmed
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso/75">
            Thank you — we&apos;re still confirming your payment for order{" "}
            <span className="font-medium text-espresso">{order.id}</span>. This
            can take a little while. Your order is not confirmed as paid yet,
            and we&apos;ll update its status as soon as the payment provider
            verifies it.
          </p>
          {order.isDemo && (
            <p className="mt-3 text-[12px] text-bronze">
              Demo order — simulated pending payment, no real charge was made.
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setStatusTick((t) => t + 1)}
              className={buttonPrimary}
            >
              Check Status Again
            </button>
            <Link
              href={`/track-order?orderId=${order.id}&token=${order.accessToken}`}
              className={buttonSecondary}
            >
              Track Order
            </Link>
          </div>
          <p className="mt-3 text-[12px] text-bronze" role="status">
            {statusTick > 0
              ? "Status checked just now — still awaiting payment confirmation."
              : ""}
          </p>
        </>
      ) : order.paymentStatus === "failed" ||
        order.paymentStatus === "cancelled" ? (
        <>
          <span className="flex size-14 items-center justify-center rounded-full border border-bronze/60 text-bronze">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-6 font-display text-4xl text-espresso md:text-5xl">
            Payment Could Not Be Completed
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso/75">
            Your payment for order{" "}
            <span className="font-medium text-espresso">{order.id}</span>{" "}
            {order.paymentStatus === "cancelled"
              ? "was cancelled"
              : "could not be completed"}
            , so this order has <strong>not</strong> been confirmed as paid and
            no charge should be retried automatically. You can safely try the
            payment again below — we won&apos;t create a duplicate order.
          </p>
          {order.isDemo && (
            <p className="mt-3 text-[12px] text-bronze">
              Demo order — simulated {order.paymentStatus} payment, no real
              charge was made.
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/checkout/payment?orderId=${order.id}`}
              className={buttonPrimary}
            >
              Retry Payment
            </Link>
            <Link href="/collections/all" className={buttonSecondary}>
              Continue Shopping
            </Link>
          </div>
        </>
      ) : (
        <>
          <span className="flex size-14 items-center justify-center rounded-full bg-espresso text-ivory">
            <Check className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-6 text-[11px] font-medium tracking-[0.2em] text-bronze uppercase">
            Order Confirmed
          </p>
          <h1 className="mt-3 font-display text-4xl text-espresso md:text-5xl">
            Thank You
            {order.contact.name ? `, ${order.contact.name.split(" ")[0]}` : ""}.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso/75">
            Your order has been confirmed and payment verified. A confirmation
            has been recorded against order{" "}
            <span className="font-medium text-espresso">{order.id}</span>.
            {order.isDemo &&
              " This is a demo order — no real payment was taken and nothing will be shipped."}
          </p>

          <dl className="mt-10 rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-3">
            <DetailRow label="Order Number">{order.id}</DetailRow>
            <DetailRow label="Payment Status">
              Paid{order.isDemo ? " (Demo)" : ""} ·{" "}
              {order.paymentProvider === "razorpay"
                ? "Razorpay"
                : "PayPal Business"}
            </DetailRow>
            <DetailRow label="Order Date">
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </DetailRow>
            <DetailRow label="Customer">
              {order.contact.name}
              <br />
              {order.contact.email} · {order.contact.phone}
            </DetailRow>
            <DetailRow label="Delivery Address">
              {order.address.address1}
              {order.address.address2
                ? `, ${order.address.address2}`
                : ""}, {order.address.city}, {order.address.state}{" "}
              {order.address.postalCode}, {countryName(order.address.country)}
            </DetailRow>
            <DetailRow label="Shipping">{order.shippingMethodName}</DetailRow>
          </dl>

          <h2 className="mt-10 font-display text-[26px] text-espresso">
            Items Ordered
          </h2>
          <ul className="mt-4 divide-y divide-champagne/60">
            {order.items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-medium text-espresso">
                    {item.name}
                  </span>
                  <span className="block text-[12px] text-bronze">
                    Qty {item.quantity} ·{" "}
                    {formatMoneyMinor(item.unitPriceMinor, order.currency)} each
                  </span>
                </span>
                <span className="shrink-0 text-[14px] font-medium text-espresso">
                  {formatMoneyMinor(
                    item.unitPriceMinor * item.quantity,
                    order.currency,
                  )}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-champagne/70 pt-4 text-[13.5px]">
            <div className="flex justify-between">
              <dt className="text-espresso/80">Subtotal</dt>
              <dd className="text-espresso">
                {formatMoneyMinor(order.subtotalMinor, order.currency)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-espresso/80">Shipping</dt>
              <dd className="text-espresso">
                {formatMoneyMinor(order.shippingMinor, order.currency)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-champagne/70 pt-3 text-[16px]">
              <dt className="font-medium text-espresso">Total Paid</dt>
              <dd className="font-semibold text-espresso">
                {formatMoneyMinor(order.totalMinor, order.currency)}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/track-order?orderId=${order.id}&token=${order.accessToken}`}
              className={buttonPrimary}
            >
              Track Order
            </Link>
            <Link href="/collections/all" className={buttonSecondary}>
              Continue Shopping
            </Link>
          </div>
          <p className="mt-5 max-w-xl text-[12px] leading-relaxed text-bronze">
            Keep your access token (shown in the Track Order link) to view this
            order again without an account. No account is needed to shop with
            House of Nooranaa.
          </p>
        </>
      )}
    </div>
  );
}
