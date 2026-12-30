"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Phone, UserRound, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRIMARY_NAVIGATION, ROUTES, SITE_CONTACT } from "@/lib/navigation";
import { BrandLogo } from "./BrandLogo";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const plainLinkClass =
  "flex items-center justify-between py-3.5 text-base font-normal tracking-[0.01em] text-espresso transition-colors duration-200 hover:text-bronze";
const childLinkClass =
  "block py-2.5 pl-4 text-sm text-espresso/80 transition-colors duration-200 hover:text-bronze";

/**
 * Mobile navigation drawer — full-height slide-in panel with Categories and
 * Collections as accordions. Radix Dialog supplies Escape-to-close, focus
 * trapping and scroll locking.
 */
export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const pathname = usePathname();
  const close = () => onOpenChange(false);
  const phoneLabel = SITE_CONTACT.phoneDisplay ?? "Contact Number";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-espresso/40 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <DialogPrimitive.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 flex w-[min(360px,92vw)] flex-col overflow-y-auto bg-ivory px-6 pt-5 pb-8 shadow-[24px_0_48px_-24px_rgba(48,42,37,0.35)] data-[state=closed]:animate-drawer-out-left data-[state=open]:animate-drawer-in-left"
        >
          <div className="flex items-center justify-between">
            <BrandLogo className="w-[118px]" />
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                aria-label="Close menu"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors duration-200 hover:text-bronze"
              >
                <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </DialogPrimitive.Close>
          </div>

          <DialogPrimitive.Title className="sr-only">
            Menu
          </DialogPrimitive.Title>

          <nav aria-label="Mobile" className="mt-6">
            <AccordionPrimitive.Root type="single" collapsible>
              {PRIMARY_NAVIGATION.map((item) =>
                item.children || item.groups ? (
                  <AccordionPrimitive.Item
                    key={item.label}
                    value={item.label}
                    className="border-b border-champagne/60"
                  >
                    <AccordionPrimitive.Header>
                      <AccordionPrimitive.Trigger className="group flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-base font-normal tracking-[0.01em] text-espresso transition-colors duration-200 hover:text-bronze">
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 text-bronze transition-transform duration-200 group-data-[state=open]:rotate-180"
                        />
                      </AccordionPrimitive.Trigger>
                    </AccordionPrimitive.Header>
                    <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in">
                      {item.groups ? (
                        <div className="space-y-4 pb-4">
                          {item.groups.map((group) => (
                            <div key={group.href}>
                              <p className="py-1.5 text-[11px] font-semibold tracking-[0.14em] text-bronze uppercase">
                                {group.label}
                              </p>
                              <ul>
                                {group.subcategories.map((sub) => (
                                  <li key={sub.href + sub.label}>
                                    <Link
                                      href={sub.href}
                                      onClick={close}
                                      className={childLinkClass}
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <div className="border-t border-champagne/60 pt-4">
                            <Link
                              href="/collections/all"
                              onClick={close}
                              aria-current={
                                pathname === "/collections/all"
                                  ? "page"
                                  : undefined
                              }
                              className="inline-flex items-center justify-center rounded-full bg-espresso px-6 py-3 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
                            >
                              All Products
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <ul className="pb-3">
                          {(item.children ?? []).map((child) =>
                            child.href ===
                            "/collections/festive-wedding-wear" ? (
                              <li
                                key={child.href}
                                className="mt-2 border-t border-champagne/60 pt-4 pb-1"
                              >
                                <Link
                                  href={child.href}
                                  onClick={close}
                                  aria-current={
                                    pathname === child.href ? "page" : undefined
                                  }
                                  className="inline-flex items-center justify-center rounded-full bg-espresso px-6 py-3 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ) : (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={close}
                                  aria-current={
                                    pathname === child.href ? "page" : undefined
                                  }
                                  className={cn(
                                    childLinkClass,
                                    pathname === child.href && "text-bronze",
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ),
                          )}
                        </ul>
                      )}
                    </AccordionPrimitive.Content>
                  </AccordionPrimitive.Item>
                ) : (
                  <div
                    key={item.label}
                    className="border-b border-champagne/60"
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn(
                        plainLinkClass,
                        pathname === item.href && "text-bronze",
                      )}
                    >
                      {item.label}
                    </Link>
                  </div>
                ),
              )}
            </AccordionPrimitive.Root>
          </nav>

          <div className="mt-8 space-y-1 border-t border-champagne/60 pt-6">
            <Link
              href={ROUTES.account}
              onClick={close}
              className="flex items-center gap-3 py-2.5 text-sm text-espresso transition-colors duration-200 hover:text-bronze"
            >
              <UserRound
                className="size-[17px]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Account
            </Link>
            <Link
              href={ROUTES.wishlist}
              onClick={close}
              className="flex items-center gap-3 py-2.5 text-sm text-espresso transition-colors duration-200 hover:text-bronze"
            >
              <Heart
                className="size-[17px]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Wishlist
            </Link>
            <a
              href={SITE_CONTACT.phoneHref ?? SITE_CONTACT.contactHref}
              onClick={close}
              className="flex items-center gap-3 py-2.5 text-sm text-espresso transition-colors duration-200 hover:text-bronze"
            >
              <Phone
                className="size-[17px]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {phoneLabel}
            </a>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
