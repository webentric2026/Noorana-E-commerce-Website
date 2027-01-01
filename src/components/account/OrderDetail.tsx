"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AccountLayout } from "@/components/account/AccountLayout";
import { orderStatusLabel } from "@/components/account/OrderRow";
import { useAccountSession } from "@/components/account/useAccountSession";
import { countryName, formatMoneyMinor, ordersForEmail } from "@/lib/checkout";
import { useCheckoutStore } from "@/stores/useCheckoutStore";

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

export function OrderDetail({ orderId }: { orderId: string }) {
  const { user } = useAccountSession();
  const orders = useCheckoutStore((s) => s.orders);
  const order = user
    ? ordersForEmail(orders, user.email ?? "").find((o) => o.id === orderId)
    : undefined;

  return (
    <AccountLayout active="orders">
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase transition-colors hover:text-espresso"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to My Orders
      </Link>

      {!order ? (
        <div className="mt-10">
          <h1 className="font-display text-[40px] leading-[1.05] text-espresso">
            Order Not Found
          </h1>
          <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-espresso/75">
            We couldn&apos;t find an order matching “{orderId}” on your account.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-6 text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
            Order Details{order.isDemo ? " · Demo Order" : ""}
          </p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
            {order.id}
          </h1>

          <dl className="mt-8 rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-3">
            <DetailRow label="Order Date">
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </DetailRow>
            <DetailRow label="Payment Status">
              <span className="capitalize">{order.paymentStatus}</span>
              {order.isDemo ? " (Demo)" : ""} ·{" "}
              {order.paymentProvider === "razorpay"
                ? "Razorpay"
                : "PayPal Business"}
            </DetailRow>
            <DetailRow label="Order Status">
              {orderStatusLabel(order)}
            </DetailRow>
            <DetailRow label="Shipping">{order.shippingMethodName}</DetailRow>
            <DetailRow label="Delivery Address">
              {order.address.address1}
              {order.address.address2
                ? `, ${order.address.address2}`
                : ""}, {order.address.city}, {order.address.state}{" "}
              {order.address.postalCode}, {countryName(order.address.country)}
            </DetailRow>
          </dl>

          <h2 className="mt-10 font-display text-[26px] text-espresso">
            Items
          </h2>
          <ul className="mt-3 divide-y divide-champagne/60">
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
              <dt className="font-medium text-espresso">Order Total</dt>
              <dd className="font-semibold text-espresso">
                {formatMoneyMinor(order.totalMinor, order.currency)}
              </dd>
            </div>
          </dl>

          <p className="mt-6 text-[12px] text-bronze">
            Prices above are the historical amounts stored with this order and
            do not change with current market pricing.
          </p>
        </>
      )}
    </AccountLayout>
  );
}
