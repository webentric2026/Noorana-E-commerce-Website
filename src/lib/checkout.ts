import { PRODUCTS, formatINR } from "@/data/products";
import type { CartItem } from "@/stores/useShopStore";

/**
 * Guest checkout domain (frontend demo implementation).
 *
 * Real shipping charges, carrier rules and payment providers are not
 * yet configured for House of Nooranaa (see docs/info.md §10 and the
 * payment sections): shipping in this file is a clearly-labelled
 * DEMO configuration for frontend testing, and demo orders generated
 * here are stored only in the browser (localStorage) — they are never
 * real orders and must never be presented as paid production orders.
 * When Supabase is configured, totals must be recomputed server-side
 * by Edge Functions; the browser-stored amounts here are for display
 * in demo mode only.
 */

export interface ContactDetails {
  name: string;
  email: string;
  phone: string;
}

export interface DeliveryAddress {
  /** ISO 3166-1 alpha-2 code. */
  country: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  /** Minor units (paise). Demo figures — not real carrier rates. */
  priceMinor: number;
  /** Country codes this method serves. */
  countries: string[];
}

export type PaymentStatus = "paid" | "pending" | "failed" | "cancelled";

/** Saved shipping address (browser-persisted until a Supabase addresses table exists). */
export interface SavedAddress {
  id: string;
  name: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface DemoOrderItem {
  productId: string;
  name: string;
  variant?: string;
  quantity: number;
  unitPriceMinor: number;
}

export interface DemoOrder {
  id: string;
  /** Unguessable guest-tracking token (never the order number alone). */
  accessToken: string;
  isDemo: true;
  items: DemoOrderItem[];
  subtotalMinor: number;
  shippingMinor: number;
  totalMinor: number;
  currency: string;
  paymentStatus: PaymentStatus;
  paymentProvider: "razorpay" | "paypal";
  /** 0 = Order Placed … 4 = Delivered (demo orders stay at 0). */
  statusIndex: number;
  shippingMethodName: string;
  contact: ContactDetails;
  address: DeliveryAddress;
  createdAt: string;
}

export const COUNTRIES: { code: string; name: string }[] = [
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
];

export function countryName(code: string): string {
  return COUNTRIES.find((c) => c.code === code)?.name ?? code;
}

/** Demo shipping configuration — manual-arrangement rates are TBC. */
export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: "in-standard",
    name: "Standard Delivery (Demo)",
    description: "Within India · demo charge for testing",
    priceMinor: 14900,
    countries: ["IN"],
  },
  {
    id: "in-express",
    name: "Express Delivery (Demo)",
    description: "Within India · demo charge for testing",
    priceMinor: 29900,
    countries: ["IN"],
  },
  {
    id: "intl-standard",
    name: "International Standard (Demo)",
    description: "Outside India · demo charge for testing",
    priceMinor: 149900,
    countries: ["US", "GB", "AE", "CA", "AU"],
  },
  {
    id: "intl-express",
    name: "International Express (Demo)",
    description: "Outside India · demo charge for testing",
    priceMinor: 249900,
    countries: ["US", "GB", "AE", "CA", "AU"],
  },
];

export function shippingMethodsFor(country: string): ShippingMethod[] {
  return SHIPPING_METHODS.filter((m) => m.countries.includes(country));
}

export function paymentProviderFor(country: string): "razorpay" | "paypal" {
  return country === "IN" ? "razorpay" : "paypal";
}

export const DDU_DISCLOSURE =
  "This order ships on DDU (Delivered Duty Unpaid) terms. Applicable import duties and taxes may be payable by the recipient in the delivery country.";

/** Demo mode is development-only unless explicitly opted in via env. */
export function isDemoCheckoutEnabled(): boolean {
  return (
    process.env.NODE_ENV === "development" ||
    process.env.NEXT_PUBLIC_DEMO_CHECKOUT === "true"
  );
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/** Indian numbers: 10 digits (optional +91/0 prefix). Others: 7–15 digits. */
export function isValidPhone(value: string, country: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || !/^[+()\-.\s0-9]+$/.test(trimmed)) return false;
  let digits = phoneDigits(trimmed);
  if (country === "IN") {
    if (digits.startsWith("91") && digits.length === 12)
      digits = digits.slice(2);
    if (digits.startsWith("0") && digits.length === 11)
      digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits);
  }
  return digits.length >= 7 && digits.length <= 15;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isInformationComplete(
  contact: ContactDetails,
  address: DeliveryAddress,
): boolean {
  return (
    contact.name.trim().length > 0 &&
    EMAIL_RE.test(contact.email.trim()) &&
    isValidPhone(contact.phone, address.country) &&
    COUNTRIES.some((c) => c.code === address.country) &&
    address.address1.trim().length > 0 &&
    address.city.trim().length > 0 &&
    address.state.trim().length > 0 &&
    address.postalCode.trim().length > 0
  );
}

export function unitPriceMinorOf(item: CartItem): number | undefined {
  if (item.unitPriceMinor !== undefined) return item.unitPriceMinor;
  const product = PRODUCTS.find((p) => p.id === item.id);
  return product?.priceINR != null ? product.priceINR * 100 : undefined;
}

export function cartSubtotalMinor(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + (unitPriceMinorOf(item) ?? 0) * item.quantity,
    0,
  );
}

export function formatMoneyMinor(minor: number, currency = "INR"): string {
  if (currency === "INR") return formatINR(Math.round(minor / 100));
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(minor / 100));
}

/** Orders belonging to a signed-in customer (matched by checkout email). */
export function ordersForEmail(
  orders: DemoOrder[],
  email: string,
): DemoOrder[] {
  const target = email.trim().toLowerCase();
  return orders
    .filter((o) => o.contact.email.trim().toLowerCase() === target)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createDemoOrderId(): string {
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `DEMO-${suffix}-${Date.now().toString(36).toUpperCase()}`;
}

export function createAccessToken(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}
