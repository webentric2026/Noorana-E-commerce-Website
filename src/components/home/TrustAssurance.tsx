"use client";

import { motion } from "motion/react";
import {
  Gem,
  Headset,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

interface TrustItem {
  heading: string;
  description: string;
  icon: LucideIcon;
}

// Exact approved copy — no additional claims are made by this strip.
const TRUST_ITEMS: TrustItem[] = [
  {
    heading: "Quality Assured",
    description: "Jewellery selected with attention to detail and finish.",
    icon: Gem,
  },
  {
    heading: "Secure Payments",
    description: "Safe and secure online checkout.",
    icon: ShieldCheck,
  },
  {
    heading: "Pan-India Shipping",
    description: "Bringing Nooranaa to your doorstep across India.",
    icon: Truck,
  },
  {
    heading: "Customer Support",
    description: "We're here to help with your orders and queries.",
    icon: Headset,
  },
];

/**
 * Trust & Assurance strip — a full-width espresso band that deliberately
 * contrasts with the surrounding ivory sections. Four centred trust
 * indicators with champagne line icons and fine bronze dividers on
 * desktop; a 2×2 grid on tablet/mobile. Informational only — items are
 * not links.
 */
export function TrustAssurance() {
  return (
    <section
      aria-labelledby="trust-assurance-heading"
      className="border-b border-champagne/50 bg-espresso"
    >
      <h2 id="trust-assurance-heading" className="sr-only">
        Trust and Assurance
      </h2>
      <motion.ul
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto grid w-full max-w-[1250px] grid-cols-2 gap-x-4 gap-y-8 px-6 py-6 lg:grid-cols-4 lg:gap-y-0 lg:px-12 lg:py-4"
      >
        {TRUST_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <li
              key={item.heading}
              className="relative flex flex-col items-center px-4 text-center"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-0 hidden h-[55%] w-px -translate-y-1/2 bg-bronze/70 lg:block"
                />
              )}
              <span
                aria-hidden="true"
                className="flex size-[34px] items-center justify-center rounded-full bg-[#40372F]"
              >
                <Icon className="size-5 text-champagne" strokeWidth={1.5} />
              </span>
              <h3 className="mt-3 text-[11px] font-semibold tracking-[0.07em] text-ivory uppercase">
                {item.heading}
              </h3>
              <p className="mt-1.5 max-w-[190px] text-[11px] leading-[1.5] text-champagne">
                {item.description}
              </p>
            </li>
          );
        })}
      </motion.ul>
    </section>
  );
}
