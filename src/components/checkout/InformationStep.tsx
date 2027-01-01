"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COUNTRIES, isInformationComplete, isValidPhone } from "@/lib/checkout";
import { useMounted } from "@/lib/useMounted";
import { CheckoutProgress } from "@/components/checkout/CheckoutProgress";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { useShopStore } from "@/stores/useShopStore";
import { cn } from "@/lib/utils";

const informationSchema = z
  .object({
    name: z.string().trim().min(1, "Please enter your full name.").max(100),
    email: z
      .string()
      .trim()
      .min(1, "Please enter your email address.")
      .email("Please enter a valid email address."),
    phone: z.string().trim().min(1, "Please enter your phone number."),
    country: z.string().min(1, "Please select your country or region."),
    address1: z.string().trim().min(1, "Please enter your street address."),
    address2: z.string().trim().max(100).optional(),
    city: z.string().trim().min(1, "Please enter your city."),
    state: z.string().trim().min(1, "Please enter your state or province."),
    postalCode: z
      .string()
      .trim()
      .min(3, "Please enter a valid postal code.")
      .max(10, "Please enter a valid postal code.")
      .regex(
        /^[A-Za-z0-9][A-Za-z0-9\s-]*$/,
        "Please enter a valid postal code.",
      ),
  })
  .superRefine((data, ctx) => {
    if (!isValidPhone(data.phone, data.country)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message:
          data.country === "IN"
            ? "Please enter a valid Indian phone number."
            : "Please enter a valid phone number for the selected country.",
      });
    }
  });

type InformationValues = z.infer<typeof informationSchema>;

const labelClass =
  "block text-[12px] font-medium tracking-[0.04em] text-espresso/80";

function inputClass(error?: string) {
  return cn(
    "mt-1 w-full border-b bg-transparent py-2.5 text-[15px] text-espresso transition-colors duration-200 outline-none placeholder:text-espresso/35 focus:border-satin-gold",
    error ? "border-satin-gold" : "border-bronze/40 hover:border-bronze/70",
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[12px] font-medium text-bronze">
      {message}
    </p>
  );
}

export function InformationStep() {
  const router = useRouter();
  const items = useShopStore((s) => s.cartItems);
  const contact = useCheckoutStore((s) => s.contact);
  const address = useCheckoutStore((s) => s.address);
  const setContact = useCheckoutStore((s) => s.setContact);
  const setAddress = useCheckoutStore((s) => s.setAddress);
  const mounted = useMounted();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<InformationValues>({
    resolver: zodResolver(informationSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      country: address.country || "IN",
      address1: address.address1,
      address2: address.address2 ?? "",
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
    },
  });

  const watchedCountry = useWatch({ control, name: "country" });

  useEffect(() => {
    if (mounted && items.length === 0) router.replace("/cart");
  }, [mounted, items.length, router]);

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-6 lg:px-10">
        <p className="text-[13px] text-bronze">Loading checkout…</p>
      </div>
    );
  }
  if (items.length === 0) return null;

  const country = watchedCountry || "IN";
  const informationComplete = isInformationComplete(contact, address);

  const onSubmit = (values: InformationValues) => {
    setContact({
      name: values.name,
      email: values.email,
      phone: values.phone,
    });
    setAddress({
      country: values.country,
      address1: values.address1,
      address2: values.address2 ? values.address2 : undefined,
      city: values.city,
      state: values.state,
      postalCode: values.postalCode,
    });
    router.push("/checkout/shipping");
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-6 md:py-14 lg:px-10">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-bronze uppercase transition-colors hover:text-espresso"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to Shopping Bag
      </Link>

      <div className="mt-6">
        <CheckoutProgress
          current={0}
          informationComplete={informationComplete}
          shippingSelected={false}
        />
      </div>

      <h1 className="mt-10 font-display text-4xl text-espresso md:text-5xl">
        Contact &amp; Delivery
      </h1>
      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-espresso/75">
        Checkout as a guest — no account or password needed. We only ask for the
        details required to deliver your order.
      </p>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <h2 className="font-display text-[26px] text-espresso">
            Contact Information
          </h2>
          <div className="mt-6 space-y-6">
            <div>
              <label htmlFor="co-name" className={labelClass}>
                Full Name
                <span aria-hidden="true" className="text-satin-gold">
                  *
                </span>
              </label>
              <input
                id="co-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "co-name-error" : undefined}
                className={inputClass(errors.name?.message)}
                {...register("name")}
              />
              <FieldError id="co-name-error" message={errors.name?.message} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-6">
              <div>
                <label htmlFor="co-email" className={labelClass}>
                  Email Address
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="co-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "co-email-error" : undefined}
                  className={inputClass(errors.email?.message)}
                  {...register("email")}
                />
                <FieldError
                  id="co-email-error"
                  message={errors.email?.message}
                />
              </div>

              <div>
                <label htmlFor="co-phone" className={labelClass}>
                  Phone Number
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder={
                    country === "IN"
                      ? "+91 98765 43210"
                      : "Enter your phone number"
                  }
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "co-phone-error" : undefined}
                  className={inputClass(errors.phone?.message)}
                  {...register("phone")}
                />
                <FieldError
                  id="co-phone-error"
                  message={errors.phone?.message}
                />
              </div>
            </div>
          </div>

          <h2 className="mt-12 font-display text-[26px] text-espresso">
            Delivery Address
          </h2>
          <div className="mt-6 space-y-6">
            <div>
              <label htmlFor="co-country" className={labelClass}>
                Country / Region
                <span aria-hidden="true" className="text-satin-gold">
                  *
                </span>
              </label>
              <select
                id="co-country"
                aria-required="true"
                aria-invalid={!!errors.country}
                aria-describedby={
                  errors.country ? "co-country-error" : undefined
                }
                className={inputClass(errors.country?.message)}
                {...register("country")}
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
              <FieldError
                id="co-country-error"
                message={errors.country?.message}
              />
            </div>

            <div>
              <label htmlFor="co-address1" className={labelClass}>
                Address Line 1
                <span aria-hidden="true" className="text-satin-gold">
                  *
                </span>
              </label>
              <input
                id="co-address1"
                type="text"
                autoComplete="address-line1"
                placeholder="Street address"
                aria-required="true"
                aria-invalid={!!errors.address1}
                aria-describedby={
                  errors.address1 ? "co-address1-error" : undefined
                }
                className={inputClass(errors.address1?.message)}
                {...register("address1")}
              />
              <FieldError
                id="co-address1-error"
                message={errors.address1?.message}
              />
            </div>

            <div>
              <label htmlFor="co-address2" className={labelClass}>
                Apartment, suite, unit, etc. (optional)
              </label>
              <input
                id="co-address2"
                type="text"
                autoComplete="address-line2"
                placeholder="Apartment, suite, unit, etc."
                className={inputClass(errors.address2?.message)}
                {...register("address2")}
              />
              <FieldError
                id="co-address2-error"
                message={errors.address2?.message}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-6">
              <div>
                <label htmlFor="co-city" className={labelClass}>
                  City
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="co-city"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="City"
                  aria-required="true"
                  aria-invalid={!!errors.city}
                  aria-describedby={errors.city ? "co-city-error" : undefined}
                  className={inputClass(errors.city?.message)}
                  {...register("city")}
                />
                <FieldError id="co-city-error" message={errors.city?.message} />
              </div>

              <div>
                <label htmlFor="co-state" className={labelClass}>
                  State / Province / Region
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="co-state"
                  type="text"
                  autoComplete="address-level1"
                  placeholder="State, province or region"
                  aria-required="true"
                  aria-invalid={!!errors.state}
                  aria-describedby={errors.state ? "co-state-error" : undefined}
                  className={inputClass(errors.state?.message)}
                  {...register("state")}
                />
                <FieldError
                  id="co-state-error"
                  message={errors.state?.message}
                />
              </div>
            </div>

            <div className="sm:max-w-[240px]">
              <label htmlFor="co-postal" className={labelClass}>
                Postal / ZIP Code
                <span aria-hidden="true" className="text-satin-gold">
                  *
                </span>
              </label>
              <input
                id="co-postal"
                type="text"
                autoComplete="postal-code"
                inputMode="text"
                placeholder="Postal code"
                aria-required="true"
                aria-invalid={!!errors.postalCode}
                aria-describedby={
                  errors.postalCode ? "co-postal-error" : undefined
                }
                className={inputClass(errors.postalCode?.message)}
                {...register("postalCode")}
              />
              <FieldError
                id="co-postal-error"
                message={errors.postalCode?.message}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-10 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-espresso px-10 py-4 text-[12px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze sm:w-auto"
          >
            Continue to Shipping
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </form>

        <OrderSummary items={items} country={country} />
      </div>
    </div>
  );
}
