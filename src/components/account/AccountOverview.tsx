"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AccountLayout } from "@/components/account/AccountLayout";
import { OrderRow } from "@/components/account/OrderRow";
import { useAccountSession } from "@/components/account/useAccountSession";
import { ordersForEmail } from "@/lib/checkout";
import { displayNameOf } from "@/lib/auth";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { useShopStore } from "@/stores/useShopStore";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-t-2 border-champagne/80 pt-4">
      <p className="font-display text-[34px] leading-none text-espresso">
        {value}
      </p>
      <p className="mt-2 text-[10px] font-medium tracking-[0.18em] text-bronze uppercase">
        {label}
      </p>
    </div>
  );
}

const quickLinkClass =
  "inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-espresso uppercase transition-colors hover:text-bronze";

export function AccountOverview() {
  const { user } = useAccountSession();
  const orders = useCheckoutStore((s) => s.orders);
  const addresses = useCheckoutStore((s) => s.addresses);
  const wishlistCount = useShopStore((s) => s.wishlistIds.length);

  const myOrders = user ? ordersForEmail(orders, user.email ?? "") : [];
  const pendingCount = myOrders.filter(
    (o) =>
      o.paymentStatus === "pending" ||
      (o.paymentStatus === "paid" && o.statusIndex < 4),
  ).length;
  const recent = myOrders.slice(0, 3);
  const firstName = user ? displayNameOf(user).split(" ")[0] : "";

  return (
    <AccountLayout active="overview">
      <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
        Your Account
      </p>
      <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
        Welcome Back{firstName ? `, ${firstName}` : ""}
      </h1>
      <p className="mt-3 text-[13.5px] text-espresso/75">
        Your Nooranaa account, all in one place.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        <Stat label="Total Orders" value={myOrders.length} />
        <Stat label="Pending Orders" value={pendingCount} />
        <Stat label="Wishlist" value={wishlistCount} />
        <Stat label="Saved Addresses" value={addresses.length} />
      </div>

      <section aria-labelledby="recent-orders-heading" className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="recent-orders-heading"
            className="text-[11px] font-semibold tracking-[0.2em] text-bronze uppercase"
          >
            Recent Orders
          </h2>
          {myOrders.length > 0 && (
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors hover:text-bronze"
            >
              View All Orders
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {recent.length === 0 ? (
          <div className="mt-5">
            <p className="text-[14px] text-espresso/80">
              You haven&apos;t placed an order yet.
            </p>
            <Link
              href="/collections/all"
              className="mt-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
            >
              Explore Jewellery
            </Link>
          </div>
        ) : (
          <ul className="mt-5 space-y-3">
            {recent.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </ul>
        )}
      </section>

      <nav
        aria-label="Quick account links"
        className="mt-14 border-t border-champagne/60 pt-8"
      >
        <h2 className="text-[11px] font-semibold tracking-[0.2em] text-bronze uppercase">
          Quick Links
        </h2>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/account/addresses" className={quickLinkClass}>
            Manage Addresses{" "}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link href="/account/wishlist" className={quickLinkClass}>
            View Wishlist <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link href="/account/profile" className={quickLinkClass}>
            Edit Personal Information{" "}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </AccountLayout>
  );
}
