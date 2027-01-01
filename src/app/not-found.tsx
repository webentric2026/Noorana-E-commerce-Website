import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | House of Nooranaa" },
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

const USEFUL_LINKS = [
  { label: "All Jewellery", href: "/collections/all" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Nose Jewelry", href: "/collections/nose-jewelry" },
  { label: "Best Sellers", href: "/collections/best-sellers" },
  {
    label: "Festive & Wedding Wear",
    href: "/collections/festive-wedding-wear",
  },
  { label: "Track Your Order", href: "/track-order" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="border-b border-champagne/50 bg-ivory">
      <div className="mx-auto w-full max-w-[760px] px-5 py-20 text-center sm:px-6 md:py-28 lg:px-10">
        <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
          Page Not Found
        </p>
        <p
          aria-hidden="true"
          className="mt-6 font-display text-[84px] leading-none text-satin-gold lg:text-[110px]"
        >
          404
        </p>
        <span
          aria-hidden="true"
          className="mx-auto mt-7 block h-px w-12 bg-satin-gold"
        />
        <h1 className="mt-7 font-display text-[36px] leading-[1.1] text-espresso lg:text-[44px]">
          This Piece Seems to Have Wandered Off
        </h1>
        <p className="mx-auto mt-4 max-w-[480px] text-[14px] leading-[1.85] text-espresso/75">
          The page you&apos;re looking for isn&apos;t here — it may have moved,
          or the address may have a small typo. Let&apos;s get you back to
          something beautiful.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/collections/all"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            Continue Shopping
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige"
          >
            Back to Homepage
          </Link>
        </div>

        <nav
          aria-label="Useful links"
          className="mt-14 border-t border-champagne/70 pt-10"
        >
          <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
            You May Also Like
          </p>
          <ul className="mx-auto mt-6 grid max-w-[560px] grid-cols-1 gap-x-8 gap-y-3 text-left sm:grid-cols-2">
            {USEFUL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center justify-between gap-3 border-b border-champagne/50 py-2.5 text-[13.5px] text-espresso transition-colors duration-200 hover:text-bronze focus-visible:ring-2 focus-visible:ring-satin-gold focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowRight
                    className="size-3.5 shrink-0 text-bronze transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[12.5px] text-bronze">
            Need a hand? Write to{" "}
            <a
              href="mailto:hello@nooranaa.com"
              className="text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
            >
              hello@nooranaa.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+919315703428"
              className="text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
            >
              +91 93157 03428
            </a>
            .
          </p>
        </nav>
      </div>
    </section>
  );
}
