"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  X,
  ZoomIn,
} from "lucide-react";
import {
  CATEGORY_META,
  OCCASION_TIERS,
  PRODUCTS,
  SUBCATEGORY_LABELS,
  formatINR,
  type Product,
} from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ROUTES } from "@/lib/navigation";
import { useShopStore } from "@/stores/useShopStore";

/**
 * Product detail view: gallery, price (when verified pricing exists),
 * quantity, Add to Bag, wishlist, care/shipping links and related
 * products from the same category.
 */
export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const addToCart = useShopStore((s) => s.addToCart);
  const setCartOpen = useShopStore((s) => s.setCartOpen);

  const saved = wishlistIds.includes(product.id);
  const category = CATEGORY_META[product.mainCategory];
  const related = PRODUCTS.filter(
    (item) =>
      item.mainCategory === product.mainCategory && item.id !== product.id,
  ).slice(0, 4);

  const discount =
    product.priceINR !== null &&
    product.compareAtPriceINR !== null &&
    product.compareAtPriceINR > product.priceINR
      ? Math.round((1 - product.priceINR / product.compareAtPriceINR) * 100)
      : null;

  const handleAddToBag = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        unitPriceMinor:
          product.priceINR !== null ? product.priceINR * 100 : undefined,
        currency: product.priceINR !== null ? "INR" : undefined,
      },
      quantity,
    );
    setCartOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 pt-8 pb-16 sm:px-8 lg:px-12 lg:pt-10 lg:pb-20">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.08em] text-bronze uppercase">
          <li>
            <Link
              href={ROUTES.home}
              className="transition-colors hover:text-espresso"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3" />
          </li>
          <li>
            <Link
              href={`/collections/${product.mainCategory}`}
              className="transition-colors hover:text-espresso"
            >
              {category.label}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3" />
          </li>
          <li aria-current="page" className="font-medium text-espresso">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery — reduced height to match the content column;
            click to open the expanded lightbox view. */}
        <div className="mx-auto w-full max-w-[560px]">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`View larger image of ${product.name}`}
            className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl bg-beige sm:aspect-[5/4]"
          >
            <div
              className="absolute inset-0"
              style={{
                transform: `scale(${product.imageScale ?? 1})`,
                transformOrigin: product.imageOrigin ?? "50% 50%",
              }}
            >
              <Image
                src={product.images[activeImage]}
                alt=""
                fill
                priority
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 z-10 flex size-9 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-sm backdrop-blur-sm"
            >
              <ZoomIn className="size-4" strokeWidth={1.5} />
            </span>
          </button>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1} of ${product.name}`}
                  aria-pressed={index === activeImage}
                  className={`relative aspect-square w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-beige transition-opacity ${
                    index === activeImage
                      ? "opacity-100 ring-2 ring-satin-gold"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Expanded image lightbox */}
        <DialogPrimitive.Root
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
        >
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-espresso/85 backdrop-blur-sm data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
            <DialogPrimitive.Content
              data-lenis-prevent
              aria-describedby={undefined}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            >
              <DialogPrimitive.Title className="sr-only">
                Enlarged image of {product.name}
              </DialogPrimitive.Title>
              <div
                className="relative aspect-square w-[min(92vw,88vh)]"
                onClick={(event) => event.stopPropagation()}
              >
                <Image
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  quality={92}
                  sizes="92vw"
                  className="object-contain"
                />
                <DialogPrimitive.Close asChild>
                  <button
                    type="button"
                    aria-label="Close expanded image"
                    className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-sm backdrop-blur-sm transition-colors hover:bg-ivory"
                  >
                    <X
                      className="size-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </DialogPrimitive.Close>
              </div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        {/* Details */}
        <div className="mx-auto w-full max-w-[520px] lg:mx-0">
          <p className="text-[10px] font-medium tracking-[0.22em] text-bronze uppercase">
            {category.label}
          </p>
          {product.badge && (
            <span className="mt-3 inline-flex rounded-full border border-satin-gold/70 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-bronze uppercase">
              {product.badge}
            </span>
          )}
          <h1 className="mt-3 font-display text-[40px] leading-[1.08] text-espresso lg:text-[48px]">
            {product.name}
          </h1>

          {product.priceINR !== null ? (
            <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
              <span className="text-[28px] leading-none font-semibold tracking-[0.01em] text-espresso lg:text-[32px]">
                {formatINR(product.priceINR)}
              </span>
              {product.compareAtPriceINR !== null &&
                product.compareAtPriceINR > product.priceINR && (
                  <>
                    <span className="text-[18px] text-bronze line-through">
                      {formatINR(product.compareAtPriceINR)}
                    </span>
                    {discount !== null && (
                      <span className="text-[13px] font-semibold text-satin-gold">
                        {discount}% off
                      </span>
                    )}
                  </>
                )}
            </p>
          ) : (
            <p className="mt-4 text-[13px] text-bronze">
              Price to be announced — please contact us for details.
            </p>
          )}

          <p className="mt-5 text-[13.5px] leading-[1.85] text-espresso/80">
            {product.description}
          </p>

          <dl className="mt-6 space-y-2.5 border-y border-champagne/60 py-5 text-[13px]">
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                Category
              </dt>
              <dd className="text-espresso">{category.label}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                Subcategory
              </dt>
              <dd className="text-espresso">
                {SUBCATEGORY_LABELS[product.subcategory] ?? product.subcategory}
              </dd>
            </div>
            {product.occasionTier && (
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                  Occasion
                </dt>
                <dd className="text-espresso">
                  {product.occasionTier === "festive"
                    ? "Festive & Wedding Wear"
                    : `Festive & Wedding Wear — ${OCCASION_TIERS[product.occasionTier]}`}
                </dd>
              </div>
            )}
            {product.colours.length > 0 && (
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                  Colour
                </dt>
                <dd className="text-espresso">{product.colours.join(", ")}</dd>
              </div>
            )}
            {product.styles.length > 0 && (
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                  Style
                </dt>
                <dd className="text-espresso">{product.styles.join(", ")}</dd>
              </div>
            )}
            {product.material && (
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 pt-0.5 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase">
                  Material
                </dt>
                <dd className="text-espresso">{product.material}</dd>
              </div>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full border border-champagne px-2 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors hover:bg-beige"
              >
                <Minus
                  className="size-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
              <span
                className="min-w-6 text-center text-[13px] font-medium"
                aria-label={`Quantity ${quantity}`}
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors hover:bg-beige"
              >
                <Plus className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze sm:flex-none sm:px-10"
            >
              <ShoppingBag
                className="size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Add to Bag
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={saved}
              aria-label={
                saved
                  ? `Remove ${product.name} from wishlist`
                  : `Save ${product.name} to wishlist`
              }
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-champagne text-espresso transition-colors duration-200 hover:border-satin-gold"
            >
              <Heart
                className="size-[18px]"
                strokeWidth={1.5}
                fill={saved ? "currentColor" : "none"}
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-5 text-[12px] leading-relaxed text-bronze">
            <Link
              href="/shipping"
              className="underline-offset-4 transition-colors hover:text-espresso hover:underline"
            >
              Shipping &amp; Delivery
            </Link>{" "}
            ·{" "}
            <Link
              href="/returns-refunds"
              className="underline-offset-4 transition-colors hover:text-espresso hover:underline"
            >
              Returns &amp; Refunds
            </Link>
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="related-products-heading"
          className="mt-16 lg:mt-20"
        >
          <h2
            id="related-products-heading"
            className="text-center font-display text-[34px] text-espresso lg:text-[40px]"
          >
            You May Also Like
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.id} className="h-full">
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
