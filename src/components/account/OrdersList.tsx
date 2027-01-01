"use client";

import Link from "next/link";
import { AccountLayout } from "@/components/account/AccountLayout";
import { OrderRow } from "@/components/account/OrderRow";
import { useAccountSession } from "@/components/account/useAccountSession";
import { ordersForEmail } from "@/lib/checkout";
import { useCheckoutStore } from "@/stores/useCheckoutStore";

export function OrdersList() {
  const { user } = useAccountSession();
  const orders = useCheckoutStore((s) => s.orders);
  const myOrders = user ? ordersForEmail(orders, user.email ?? "") : [];

  return (
    <AccountLayout active="orders">
      <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
        Your Account
      </p>
      <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
        My Orders
      </h1>
      <p className="mt-3 text-[13.5px] text-espresso/75">
        Keep track of your Nooranaa purchases.
      </p>

      {myOrders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-14 text-center">
          <h2 className="font-display text-3xl text-espresso">No Orders Yet</h2>
          <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-espresso/75">
            Your next favourite piece might be waiting for you.
          </p>
          <Link
            href="/collections/all"
            className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Explore Jewellery
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {myOrders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </ul>
      )}
    </AccountLayout>
  );
}
