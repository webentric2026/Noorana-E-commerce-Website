"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ContactForm } from "@/components/contact/ContactForm";
import { InstagramIcon } from "@/components/home/InstagramShowcase";
import contactImage from "@/assets/products/product-1/1.png";

const EMAIL = "hello@nooranaa.com";
const PHONE_DISPLAY = "+91 93157 03428";
const PHONE_HREF = "tel:+919315703428";
const INSTAGRAM_URL = "https://www.instagram.com/nooranaa.official/";

const infoLabelClass =
  "text-[10px] font-medium tracking-[0.2em] text-bronze uppercase";
const infoLinkClass =
  "text-[14px] text-espresso transition-colors duration-200 hover:text-bronze";

/**
 * Contact page body: editorial portrait image (desktop only, height
 * matched to the form column) beside the heading, underline-style
 * form and verified contact details; on mobile the form stands alone.
 * Entrance is a single gentle fade/rise, disabled under reduced-motion.
 */
export function ContactPageContent() {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? false : { opacity: 0, y: 16 };

  return (
    <section
      aria-labelledby="contact-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto grid w-full max-w-[1300px] gap-10 px-5 pt-6 pb-16 sm:px-8 sm:pt-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-10">
        {/* Editorial image: desktop only, stretched to the form column's height */}
        <motion.div
          initial={entrance}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative hidden overflow-hidden bg-beige lg:order-1 lg:block lg:h-full"
        >
          <Image
            src={contactImage}
            alt="Woman wearing a wide gold-tone mesh temple necklace with a circular pendant and matching oval earrings with pearl drops"
            fill
            priority
            quality={90}
            sizes="50vw"
            className="object-cover object-[50%_35%]"
          />
        </motion.div>

        <motion.div
          initial={entrance}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <p className="mt-8 text-[11px] font-medium tracking-[0.24em] text-bronze uppercase sm:mt-10 lg:mt-6">
            Let&apos;s Connect
          </p>
          <div className="mt-3 flex items-start gap-3">
            <h1
              id="contact-heading"
              className="font-display text-[48px] leading-[1.02] text-espresso lg:text-[52px]"
            >
              Contact Us
            </h1>
            <span className="group relative mt-2 inline-flex shrink-0 lg:mt-3">
              <button
                type="button"
                aria-label="About contacting us"
                aria-describedby="contact-info-tooltip"
                className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-bronze/50 font-display text-[15px] text-bronze italic transition-colors duration-200 hover:border-satin-gold hover:text-espresso focus-visible:ring-2 focus-visible:ring-satin-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory focus-visible:outline-none"
              >
                i
              </button>
              <span
                id="contact-info-tooltip"
                role="tooltip"
                className="pointer-events-none invisible absolute top-full right-0 z-20 mt-2 w-[260px] max-w-[calc(100vw-2.5rem)] rounded-lg border border-champagne bg-ivory px-4 py-3 text-[12.5px] leading-[1.7] text-espresso/80 opacity-0 shadow-[0_16px_32px_-20px_rgba(48,42,37,0.35)] transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 lg:right-auto lg:left-0"
              >
                Whether you&apos;re looking for more information about a piece,
                need assistance with an order, or simply want to get in touch,
                we&apos;re here to help.
              </span>
            </span>
          </div>

          <ContactForm />

          <div
            aria-label="Contact information"
            className="mt-12 border-t border-champagne/60 pt-8 lg:mt-5 lg:pt-4"
          >
            <dl className="grid gap-6 sm:grid-cols-3">
              <div>
                <dt className={infoLabelClass}>Email</dt>
                <dd className="mt-2 lg:mt-1">
                  <Link href={`mailto:${EMAIL}`} className={infoLinkClass}>
                    {EMAIL}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className={infoLabelClass}>Phone</dt>
                <dd className="mt-2 lg:mt-1">
                  <Link href={PHONE_HREF} className={infoLinkClass}>
                    {PHONE_DISPLAY}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className={infoLabelClass}>Instagram</dt>
                <dd className="mt-2 lg:mt-1">
                  <Link
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="House of Nooranaa on Instagram (opens in a new tab)"
                    className={`${infoLinkClass} inline-flex items-center gap-2`}
                  >
                    <InstagramIcon className="size-4 shrink-0 text-bronze" />
                    @nooranaa.official
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
