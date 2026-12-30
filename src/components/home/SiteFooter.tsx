"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";
import { InstagramIcon } from "@/components/home/InstagramShowcase";
import { ROUTES } from "@/lib/navigation";

const INSTAGRAM_URL = "https://www.instagram.com/nooranaa.official/";
const WEBENTRIC_URL = "https://www.webentric.in";
const PHONE_DISPLAY = "93157 03428";
const PHONE_HREF = "tel:+919315703428";
const EMAIL = "hello@nooranaa.com";
const GSTIN = "07CLPPC5594K1ZH";

interface FooterLink {
  label: string;
  href: string;
}

const SHOP_LINKS: FooterLink[] = [
  { label: "All Jewellery", href: "/collections/all" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Jhumkas", href: "/collections/earrings" },
  { label: "Nose Jewelry", href: "/collections/nose-jewelry" },
  {
    label: "Festive & Wedding Wear",
    href: "/collections/festive-wedding-wear",
  },
  { label: "Best Sellers", href: ROUTES.bestSellers },
  { label: "New Arrivals", href: "/new-arrivals" },
];

const CUSTOMER_CARE_LINKS: FooterLink[] = [
  { label: "Contact Us", href: ROUTES.contact },
  { label: "FAQs", href: "/faqs" },
  { label: "Shipping & Delivery", href: "/shipping" },
  { label: "Returns & Refunds", href: "/returns-refunds" },
  { label: "Order Tracking", href: "/order-tracking" },
  { label: "Payment Information", href: "/payment-information" },
  { label: "Jewellery Care Guide", href: "/jewellery-care" },
  { label: "Size Guide", href: "/size-guide" },
];

const INFORMATION_LINKS: FooterLink[] = [
  { label: "Our Story", href: ROUTES.ourStory },
  { label: "About House of Nooranaa", href: ROUTES.ourStory },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Return & Refund Policy", href: "/returns-refunds" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Frequently Asked Questions", href: "/faqs" },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Return & Refund Policy", href: "/returns-refunds" },
];

const columnHeadingClass =
  "text-[11px] font-semibold tracking-[0.18em] text-ivory uppercase";
const footerLinkClass =
  "block py-1 text-[12.5px] text-beige/90 transition-colors duration-200 hover:text-satin-gold";

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: FooterLink[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className={`flex w-full cursor-pointer items-center justify-between gap-3 text-left lg:pointer-events-none lg:cursor-default ${columnHeadingClass}`}
        >
          {title}
          <ChevronDown
            aria-hidden="true"
            className={`size-4 shrink-0 text-champagne transition-transform duration-300 lg:hidden ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:grid-rows-[1fr] lg:opacity-100 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="min-h-0 overflow-hidden lg:overflow-visible">
          <span className="block lg:mt-5">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </span>
        </ul>
      </div>
    </div>
  );
}

const newsletterSchema = z.object({
  email: z.email("Please enter a valid email address."),
});
type NewsletterValues = z.infer<typeof newsletterSchema>;

function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    mode: "onBlur",
  });

  const onSubmit = () => {
    // No subscription backend is connected yet — be honest about it
    // rather than pretending the address was saved.
    setSubmitted(true);
  };

  return (
    <div className="mt-8 max-w-[340px]">
      <h3 className={columnHeadingClass}>Stay Connected</h3>
      <p className="mt-2.5 text-[12px] leading-[1.7] text-champagne/85">
        Be the first to discover new arrivals, latest collections and updates
        from House of Nooranaa.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <div
          className={`flex items-center gap-1 rounded-full border bg-ivory p-1 transition-colors duration-200 ${
            errors.email ? "border-satin-gold" : "border-champagne/70"
          }`}
        >
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            aria-invalid={!!errors.email}
            aria-describedby={
              errors.email ? "newsletter-email-error" : undefined
            }
            className="min-w-0 flex-1 bg-transparent px-4 py-2 text-[13px] text-espresso outline-none placeholder:text-bronze"
            {...register("email")}
          />
          <button
            type="submit"
            className="shrink-0 cursor-pointer rounded-full bg-espresso px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Subscribe
          </button>
        </div>
        {errors.email && (
          <p
            id="newsletter-email-error"
            role="alert"
            className="mt-2.5 text-[11px] text-champagne"
          >
            {errors.email.message}
          </p>
        )}
        {submitted && !errors.email && (
          <p
            role="status"
            className="mt-2.5 text-[11px] leading-[1.6] text-champagne"
          >
            Thank you for your interest — subscriptions open soon, and
            we&apos;ll be in touch once they do.
          </p>
        )}
      </form>
    </div>
  );
}

/**
 * Site footer — deep espresso ground closing the homepage: brand and
 * newsletter, shop/customer-care/information columns, contact details
 * with GSTIN, Instagram social row, and the legal bar. Navigation
 * columns collapse to accessible accordions on mobile.
 */
export function SiteFooter() {
  // Current year without reading Date during prerender (blocked by
  // Cache Components): server snapshot is the placeholder year.
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026,
  );

  return (
    <footer className="bg-espresso text-beige">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto w-full max-w-[1300px] px-5 pt-14 pb-8 sm:px-8 lg:px-12 lg:pt-16"
      >
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[25fr_15fr_18fr_18fr_24fr] lg:gap-10">
          {/* Brand + newsletter */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link
              href={ROUTES.home}
              aria-label="House of Nooranaa — home"
              className="inline-block"
            >
              <Image
                src="/images/brand/logo.png"
                alt="House of Nooranaa logo"
                width={2472}
                height={1299}
                quality={90}
                sizes="190px"
                className="h-auto w-[190px]"
              />
            </Link>
            <p className="mt-5 max-w-[320px] text-[12.5px] leading-[1.85] text-champagne/85">
              House of Nooranaa brings together the charm of traditional Indian
              jewellery and the beauty of contemporary design. Discover
              jewellery that celebrates individuality and lets you express your
              unique style.
            </p>
            <p className="mt-4 font-display text-[19px] text-ivory italic">
              Khud Ki Pehchaan.
            </p>
            <NewsletterForm />
          </div>

          <FooterColumn
            title="Shop"
            links={SHOP_LINKS}
            className="border-t border-bronze/40 pt-4 lg:border-t-0 lg:pt-0"
          />
          <FooterColumn
            title="Customer Care"
            links={CUSTOMER_CARE_LINKS}
            className="border-t border-bronze/40 pt-4 lg:border-t-0 lg:pt-0"
          />
          <FooterColumn
            title="Information"
            links={INFORMATION_LINKS}
            className="border-t border-bronze/40 pt-4 lg:border-t-0 lg:pt-0"
          />

          {/* Contact */}
          <div className="border-t border-bronze/40 pt-4 lg:border-t-0 lg:pt-0">
            <h3 className={columnHeadingClass}>Get in Touch</h3>
            <ul className="mt-5 space-y-4 text-[13px]">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-champagne"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={PHONE_HREF}
                  aria-label={`Call House of Nooranaa on ${PHONE_DISPLAY}`}
                  className="text-beige/90 transition-colors duration-200 hover:text-satin-gold"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-champagne"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${EMAIL}`}
                  aria-label={`Email House of Nooranaa at ${EMAIL}`}
                  className="text-beige/90 transition-colors duration-200 hover:text-satin-gold"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon className="mt-0.5 size-4 shrink-0 text-champagne" />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="House of Nooranaa on Instagram, @nooranaa.official (opens in a new tab)"
                  className="text-beige/90 transition-colors duration-200 hover:text-satin-gold"
                >
                  @nooranaa.official
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[11px] tracking-[0.04em] text-champagne/70">
              GSTIN: {GSTIN}
            </p>
          </div>
        </div>

        {/* Social row */}
        <div className="mt-12 flex items-center gap-3 border-t border-bronze/50 pt-7">
          <p className="text-[10px] font-medium tracking-[0.24em] text-champagne/80 uppercase">
            Follow Our Journey
          </p>
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="House of Nooranaa on Instagram (opens in a new tab)"
            className="flex size-9 items-center justify-center rounded-full border border-champagne/60 text-champagne transition-colors duration-200 hover:border-satin-gold hover:text-satin-gold"
          >
            <InstagramIcon className="size-4" />
          </Link>
        </div>

        {/* Legal bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-bronze/50 pt-6 text-[11px] text-champagne/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} HN Luxury Designs (House of Nooranaa). All Rights Reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-end">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-satin-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-5 text-center text-[11px] text-champagne/70">
          Website Designed and Developed by{" "}
          <Link
            href={WEBENTRIC_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Webentric (opens in a new tab)"
            className="text-champagne transition-colors duration-200 hover:text-satin-gold"
          >
            Webentric
          </Link>
        </p>
      </motion.div>
    </footer>
  );
}
