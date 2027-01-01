import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const CHECKOUT_STEPS = [
  { key: "information", label: "Information", href: "/checkout/information" },
  { key: "shipping", label: "Shipping", href: "/checkout/shipping" },
  { key: "payment", label: "Payment", href: "/checkout/payment" },
] as const;

export type CheckoutStepIndex = 0 | 1 | 2;

/**
 * Checkout progress indicator. Completed steps are links (so details
 * can be edited); future steps are inert. The shopping bag is a
 * separate step before checkout and is not shown here.
 */
export function CheckoutProgress({
  current,
  informationComplete,
  shippingSelected,
}: {
  current: CheckoutStepIndex;
  informationComplete: boolean;
  shippingSelected: boolean;
}) {
  const completed = [informationComplete, shippingSelected, false];

  return (
    <nav aria-label="Checkout progress">
      <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8">
        {CHECKOUT_STEPS.map((step, index) => {
          const isCurrent = index === current;
          const isCompleted = index < current && completed[index];
          const reachable =
            index < current && (index === 0 || informationComplete);
          const label = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors duration-200",
                  isCurrent
                    ? "border-espresso bg-espresso text-ivory"
                    : isCompleted
                      ? "border-satin-gold bg-ivory text-bronze"
                      : "border-champagne bg-ivory text-bronze/70",
                )}
              >
                {isCompleted ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "text-[11px] font-medium tracking-[0.14em] uppercase",
                  isCurrent
                    ? "text-espresso underline decoration-satin-gold decoration-2 underline-offset-4"
                    : isCompleted
                      ? "text-bronze"
                      : "text-bronze/60",
                )}
              >
                {step.label}
              </span>
            </>
          );

          return (
            <li key={step.key} className="flex items-center gap-5 sm:gap-8">
              {reachable ? (
                <Link
                  href={step.href}
                  aria-current={isCurrent ? "step" : undefined}
                  className="flex items-center gap-2 rounded-full focus-visible:ring-2 focus-visible:ring-satin-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory focus-visible:outline-none"
                >
                  {label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  aria-disabled={!isCurrent}
                  className="flex items-center gap-2"
                >
                  {label}
                </span>
              )}
              {index < CHECKOUT_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px w-6 sm:w-10",
                    isCompleted ? "bg-satin-gold" : "bg-champagne",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Clearly-labelled notice shown only in frontend demo mode. */
export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="note"
      className="rounded-md border border-dashed border-bronze/50 bg-beige/40 px-4 py-3 text-[12px] leading-relaxed text-bronze"
    >
      <span className="font-semibold tracking-[0.08em] uppercase">
        Demo mode&nbsp;
      </span>
      {children}
    </p>
  );
}
