import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatMoneyMinor, type DemoOrder } from "@/lib/checkout";

export const ORDER_STATUS_STEPS = [
  "Order Placed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
] as const;

export function orderStatusLabel(order: DemoOrder): string {
  if (order.paymentStatus === "pending") return "Payment Pending";
  if (order.paymentStatus === "failed") return "Payment Failed";
  if (order.paymentStatus === "cancelled") return "Cancelled";
  return ORDER_STATUS_STEPS[order.statusIndex] ?? "Order Placed";
}

export function OrderRow({ order }: { order: DemoOrder }) {
  const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <li>
      <Link
        href={`/account/orders/${order.id}`}
        className="group flex items-center justify-between gap-4 rounded-md border border-champagne/70 px-5 py-4 transition-colors duration-200 hover:border-bronze/50 focus-visible:ring-2 focus-visible:ring-satin-gold focus-visible:outline-none"
      >
        <span className="min-w-0">
          <span className="block truncate text-[14px] font-medium text-espresso">
            {order.id}
            {order.isDemo && (
              <span className="ml-2 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                Demo
              </span>
            )}
          </span>
          <span className="mt-0.5 block text-[12px] text-bronze">
            {new Date(order.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {itemCount} {itemCount === 1 ? "item" : "items"} ·{" "}
            {orderStatusLabel(order)}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <span className="text-[14px] font-semibold text-espresso">
            {formatMoneyMinor(order.totalMinor, order.currency)}
          </span>
          <span className="hidden items-center gap-1 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase transition-colors group-hover:text-espresso sm:inline-flex">
            View Details
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </li>
  );
}
