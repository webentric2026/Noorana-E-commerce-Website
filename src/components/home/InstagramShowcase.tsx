"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Bookmark, Ellipsis, Heart, MessageCircle, Send } from "lucide-react";
import profileAvatar from "@/assets/logo/logo for insta dp.jpg";
import post1 from "@/assets/instagram/post-1.jpg";

/** Instagram glyph drawn in the Lucide outline style (brand icons are
 *  no longer shipped by lucide-react). */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
import post2 from "@/assets/instagram/post-2.jpg";
import post3 from "@/assets/instagram/post-3.jpg";

const INSTAGRAM_URL = "https://www.instagram.com/nooranaa.official/";

interface InstagramPost {
  image: StaticImageData;
  alt: string;
  position: string;
}

// Actual Instagram post creatives from src/assets/instagram — displayed
// as-is (no interface mockups, filters or invented post URLs).
const POSTS: InstagramPost[] = [
  {
    image: post1,
    alt: "House of Nooranaa order packaging with turquoise jhumka earrings, thank-you cards and a gifted gold chain",
    position: "object-[50%_45%]",
  },
  {
    image: post2,
    alt: "Hand wearing an ornate gold floral ring and a gold bangle against beige fabric",
    position: "object-[50%_45%]",
  },
  {
    image: post3,
    alt: "Woman wearing a gold necklace with red and green stone drops and a matching earring",
    position: "object-[50%_45%]",
  },
];

/**
 * Instagram showcase — the brand's actual post creatives presented as
 * Instagram post cards (profile header, image, action row) under the
 * @nooranaa.official handle. Each card links to the official profile
 * (no post URLs are invented); the handle and Follow CTA do the same.
 */
export function InstagramShowcase() {
  return (
    <section
      aria-labelledby="instagram-showcase-heading"
      className="border-b border-champagne/50 bg-ivory"
    >
      <div className="mx-auto w-full max-w-[1250px] px-5 py-14 sm:px-8 md:px-10 lg:px-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <p className="text-[10px] font-medium tracking-[0.24em] text-bronze uppercase sm:text-[11px]">
            Join us on social
          </p>
          <h2
            id="instagram-showcase-heading"
            className="mt-3 font-display text-[40px] leading-[1.05] text-espresso sm:text-[46px] lg:text-[52px]"
          >
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="House of Nooranaa on Instagram, @nooranaa.official (opens in a new tab)"
              className="inline-flex items-center gap-3 leading-none transition-colors duration-200 hover:text-bronze"
            >
              <InstagramIcon className="size-7 shrink-0 translate-y-px text-satin-gold sm:size-8" />
              <span className="leading-none italic">@nooranaa.official</span>
            </Link>
          </h2>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          aria-label="Posts from @nooranaa.official on Instagram"
          data-lenis-prevent
          className="mt-10 flex snap-x [scrollbar-width:none] gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:gap-5 md:[&::-webkit-scrollbar]:hidden"
          tabIndex={0}
        >
          {POSTS.map((post) => (
            <li
              key={post.alt}
              className="w-[78vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              {/* Instagram post card: profile header, post image, actions.
                  The whole card links to the official profile (no post
                  URLs are invented); icons are decorative. */}
              <Link
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram post by @nooranaa.official — open profile in a new tab`}
                className="group block overflow-hidden rounded-xl border border-champagne/60 bg-white shadow-[0_2px_16px_rgba(48,42,37,0.06)]"
              >
                <span className="flex items-center gap-2.5 px-3.5 py-3">
                  <Image
                    src={profileAvatar}
                    alt=""
                    width={68}
                    height={68}
                    className="size-8 shrink-0 rounded-full object-cover ring-1 ring-champagne"
                  />
                  <span className="text-[13px] leading-tight font-semibold text-espresso">
                    nooranaa.official
                  </span>
                  <Ellipsis
                    className="ml-auto size-5 shrink-0 text-espresso/70"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="relative block aspect-[4/5] overflow-hidden bg-beige">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    quality={88}
                    sizes="(max-width: 767px) 78vw, (max-width: 1023px) 33vw, 380px"
                    className={`object-cover ${post.position} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                  />
                </span>
                <span className="flex items-center gap-3.5 px-3.5 pt-3 pb-3.5">
                  <Heart
                    className="size-5 text-espresso"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <MessageCircle
                    className="size-5 text-espresso"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <Send
                    className="size-5 text-espresso"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <Bookmark
                    className="ml-auto size-5 text-espresso"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-9 text-center"
        >
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow House of Nooranaa on Instagram (opens in a new tab)"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            <InstagramIcon className="size-4" />
            Follow Us on Instagram
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
