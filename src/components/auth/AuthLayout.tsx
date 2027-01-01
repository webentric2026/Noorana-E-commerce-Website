"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import authImage from "@/assets/products/product-7/1.png";

interface AuthLayoutProps {
  heading: string;
  supporting: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Shared split-screen authentication layout: form panel dominant on
 * the left (~55%) and editorial image right (~45%) on desktop,
 * constrained to the viewport height below the header; on mobile a
 * short image banner (180px) sits on top with the form below, sized
 * so login fits one screen without scrolling.
 */
export function AuthLayout({
  heading,
  supporting,
  children,
  footer,
}: AuthLayoutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="border-b border-champagne/50 bg-ivory"
      aria-labelledby="auth-heading"
    >
      <div className="grid lg:grid-cols-[55%_45%]">
        <div
          data-lenis-prevent
          className="relative order-2 flex items-center px-6 py-8 sm:px-10 sm:py-10 lg:order-1 lg:h-[calc(100svh-155px)] lg:overflow-y-auto lg:px-16 lg:py-6 xl:px-24"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto w-full max-w-[480px]"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
              House of Nooranaa
            </p>
            <h1
              id="auth-heading"
              className="mt-3 font-display text-[36px] leading-[1.05] text-espresso lg:text-[44px]"
            >
              {heading}
            </h1>
            <p className="mt-3 text-[13.5px] leading-[1.85] text-espresso/75">
              {supporting}
            </p>

            <div className="mt-7 lg:mt-8">{children}</div>

            {footer && <div className="mt-7">{footer}</div>}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative order-1 h-[180px] overflow-hidden bg-beige sm:h-[210px] lg:order-2 lg:h-[calc(100svh-155px)]"
        >
          <Image
            src={authImage}
            alt="Bride wearing elaborate gold-tone traditional Indian bridal jewellery with a maang tikka"
            fill
            priority
            quality={90}
            sizes="(max-width: 1023px) 100vw, 45vw"
            className="object-cover object-[50%_30%] lg:object-[50%_22%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
