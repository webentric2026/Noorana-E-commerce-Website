"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AccountLayout } from "@/components/account/AccountLayout";
import { useAccountSession } from "@/components/account/useAccountSession";
import {
  COUNTRIES,
  countryName,
  isValidPhone,
  type SavedAddress,
} from "@/lib/checkout";
import { useCheckoutStore } from "@/stores/useCheckoutStore";
import { cn } from "@/lib/utils";

const addressSchema = z
  .object({
    name: z.string().trim().min(1, "Please enter the full name.").max(100),
    phone: z.string().trim().min(1, "Please enter a phone number."),
    address1: z.string().trim().min(1, "Please enter the street address."),
    address2: z.string().trim().max(100).optional(),
    city: z.string().trim().min(1, "Please enter the city."),
    state: z.string().trim().min(1, "Please enter the state or province."),
    postalCode: z
      .string()
      .trim()
      .min(3, "Please enter a valid postal code.")
      .max(10, "Please enter a valid postal code.")
      .regex(
        /^[A-Za-z0-9][A-Za-z0-9\s-]*$/,
        "Please enter a valid postal code.",
      ),
    country: z.string().min(1, "Please select a country."),
    isDefault: z.boolean().optional(),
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

type AddressValues = z.infer<typeof addressSchema>;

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
    <p
      id={id}
      role="alert"
      className="mt-1.5 text-[12px] font-medium text-bronze"
    >
      {message}
    </p>
  );
}

const EMPTY_FORM: AddressValues = {
  name: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "IN",
  isDefault: false,
};

export function AddressesPage() {
  const { user } = useAccountSession();
  const addresses = useCheckoutStore((s) => s.addresses);
  const addAddress = useCheckoutStore((s) => s.addAddress);
  const updateAddress = useCheckoutStore((s) => s.updateAddress);
  const deleteAddress = useCheckoutStore((s) => s.deleteAddress);
  const setDefaultAddress = useCheckoutStore((s) => s.setDefaultAddress);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: EMPTY_FORM,
  });

  const openAdd = () => {
    setEditingId(null);
    reset({
      ...EMPTY_FORM,
      name: user
        ? ((user.user_metadata.full_name as string | undefined) ?? "")
        : "",
    });
    setFormOpen(true);
  };

  const openEdit = (address: SavedAddress) => {
    setEditingId(address.id);
    reset({
      name: address.name,
      phone: address.phone,
      address1: address.address1,
      address2: address.address2 ?? "",
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
      isDefault: address.isDefault,
    });
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
    reset(EMPTY_FORM);
  };

  const onSubmit = (values: AddressValues) => {
    const payload = {
      name: values.name,
      phone: values.phone,
      address1: values.address1,
      address2: values.address2 ? values.address2 : undefined,
      city: values.city,
      state: values.state,
      postalCode: values.postalCode,
      country: values.country,
      isDefault: Boolean(values.isDefault) || addresses.length === 0,
    };
    if (editingId) updateAddress(editingId, payload);
    else addAddress(payload);
    closeForm();
  };

  return (
    <AccountLayout active="addresses">
      <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
        Your Account
      </p>
      <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
        My Addresses
      </h1>
      <p className="mt-3 text-[13.5px] text-espresso/75">
        Manage the addresses you use for your Nooranaa orders.
      </p>

      {addresses.length === 0 && !formOpen ? (
        <div className="mt-10 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-14 text-center">
          <h2 className="font-display text-3xl text-espresso">
            No Saved Addresses
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-espresso/75">
            Add a delivery address to make checkout quicker next time.
          </p>
          <button
            type="button"
            onClick={openAdd}
            className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add New Address
          </button>
        </div>
      ) : (
        <>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => (
              <li
                key={address.id}
                className="rounded-md border border-champagne/70 px-5 py-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[14px] font-medium text-espresso">
                    {address.name}
                  </p>
                  {address.isDefault && (
                    <span className="shrink-0 rounded-full bg-beige px-3 py-1 text-[10px] font-semibold tracking-[0.1em] text-bronze uppercase">
                      Default
                    </span>
                  )}
                </div>
                <address className="mt-2 text-[13px] leading-relaxed text-espresso/80 not-italic">
                  {address.address1}
                  {address.address2 ? `, ${address.address2}` : ""}
                  <br />
                  {address.city}, {address.state} {address.postalCode}
                  <br />
                  {countryName(address.country)}
                  <br />
                  <span className="text-bronze">{address.phone}</span>
                </address>

                {confirmDeleteId === address.id ? (
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-champagne/60 pt-3">
                    <p className="text-[12px] text-espresso">
                      Delete this address?
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        deleteAddress(address.id);
                        setConfirmDeleteId(null);
                      }}
                      className="text-[12px] font-semibold text-bronze uppercase transition-colors hover:text-espresso"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-[12px] font-medium text-espresso/70 uppercase transition-colors hover:text-espresso"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-champagne/60 pt-3">
                    <button
                      type="button"
                      onClick={() => openEdit(address)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-espresso uppercase transition-colors hover:text-bronze"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(address.id)}
                      aria-label={`Delete address for ${address.name}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-bronze uppercase transition-colors hover:text-espresso"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      Delete
                    </button>
                    {!address.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(address.id)}
                        className="text-[11px] font-medium tracking-[0.06em] text-espresso/80 uppercase transition-colors hover:text-bronze"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {!formOpen && (
            <button
              type="button"
              onClick={openAdd}
              className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add New Address
            </button>
          )}
        </>
      )}

      {formOpen && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-8 rounded-md border border-champagne/70 px-6 py-6"
        >
          <h2 className="font-display text-[24px] text-espresso">
            {editingId ? "Edit Address" : "Add New Address"}
          </h2>
          <div className="mt-6 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-6">
              <div>
                <label htmlFor="addr-name" className={labelClass}>
                  Full Name
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="addr-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter full name"
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "addr-name-error" : undefined}
                  className={inputClass(errors.name?.message)}
                  {...register("name")}
                />
                <FieldError
                  id="addr-name-error"
                  message={errors.name?.message}
                />
              </div>
              <div>
                <label htmlFor="addr-phone" className={labelClass}>
                  Phone Number
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="addr-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Enter phone number"
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                  aria-describedby={
                    errors.phone ? "addr-phone-error" : undefined
                  }
                  className={inputClass(errors.phone?.message)}
                  {...register("phone")}
                />
                <FieldError
                  id="addr-phone-error"
                  message={errors.phone?.message}
                />
              </div>
            </div>

            <div>
              <label htmlFor="addr-line1" className={labelClass}>
                Address Line 1
                <span aria-hidden="true" className="text-satin-gold">
                  *
                </span>
              </label>
              <input
                id="addr-line1"
                type="text"
                autoComplete="address-line1"
                placeholder="Street address"
                aria-required="true"
                aria-invalid={!!errors.address1}
                aria-describedby={
                  errors.address1 ? "addr-line1-error" : undefined
                }
                className={inputClass(errors.address1?.message)}
                {...register("address1")}
              />
              <FieldError
                id="addr-line1-error"
                message={errors.address1?.message}
              />
            </div>

            <div>
              <label htmlFor="addr-line2" className={labelClass}>
                Address Line 2 (optional)
              </label>
              <input
                id="addr-line2"
                type="text"
                autoComplete="address-line2"
                placeholder="Apartment, suite, unit, etc."
                className={inputClass()}
                {...register("address2")}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-6">
              <div>
                <label htmlFor="addr-city" className={labelClass}>
                  City
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="addr-city"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="City"
                  aria-required="true"
                  aria-invalid={!!errors.city}
                  aria-describedby={errors.city ? "addr-city-error" : undefined}
                  className={inputClass(errors.city?.message)}
                  {...register("city")}
                />
                <FieldError
                  id="addr-city-error"
                  message={errors.city?.message}
                />
              </div>
              <div>
                <label htmlFor="addr-state" className={labelClass}>
                  State / Province
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="addr-state"
                  type="text"
                  autoComplete="address-level1"
                  placeholder="State or province"
                  aria-required="true"
                  aria-invalid={!!errors.state}
                  aria-describedby={
                    errors.state ? "addr-state-error" : undefined
                  }
                  className={inputClass(errors.state?.message)}
                  {...register("state")}
                />
                <FieldError
                  id="addr-state-error"
                  message={errors.state?.message}
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-6">
              <div>
                <label htmlFor="addr-postal" className={labelClass}>
                  Postal Code
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <input
                  id="addr-postal"
                  type="text"
                  autoComplete="postal-code"
                  placeholder="Postal code"
                  aria-required="true"
                  aria-invalid={!!errors.postalCode}
                  aria-describedby={
                    errors.postalCode ? "addr-postal-error" : undefined
                  }
                  className={inputClass(errors.postalCode?.message)}
                  {...register("postalCode")}
                />
                <FieldError
                  id="addr-postal-error"
                  message={errors.postalCode?.message}
                />
              </div>
              <div>
                <label htmlFor="addr-country" className={labelClass}>
                  Country
                  <span aria-hidden="true" className="text-satin-gold">
                    *
                  </span>
                </label>
                <select
                  id="addr-country"
                  aria-required="true"
                  className={inputClass()}
                  {...register("country")}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-espresso/85">
              <input
                type="checkbox"
                className="size-4 accent-[#79664E]"
                {...register("isDefault")}
              />
              Set as my default shipping address
            </label>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze"
            >
              {editingId ? "Save Address" : "Add Address"}
            </button>
            <button
              type="button"
              onClick={closeForm}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <p className="mt-8 text-[11px] leading-relaxed text-bronze">
        Saved addresses are kept in this browser for now. Account-synced
        addresses arrive with the online ordering backend — placed orders always
        retain their original delivery details.
      </p>
      <p className="mt-3 text-[12px] text-bronze">
        <Link
          href="/checkout/information"
          className="underline underline-offset-4 transition-colors hover:text-espresso"
        >
          Use a saved address at checkout
        </Link>
      </p>
    </AccountLayout>
  );
}
