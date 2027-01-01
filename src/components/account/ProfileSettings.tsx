"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { AccountLayout } from "@/components/account/AccountLayout";
import {
  AuthFieldError,
  PasswordField,
  authInputClass,
  authLabelClass,
} from "@/components/auth/authFields";
import { useAccountSession } from "@/components/account/useAccountSession";
import {
  displayNameOf,
  signOut,
  updatePassword,
  updateProfileMetadata,
} from "@/lib/auth";
import { isValidPhone } from "@/lib/checkout";
import { updateDemoProfile } from "@/lib/demoAuth";
import { cn } from "@/lib/utils";

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" || isValidPhone(value, "IN") || isValidPhone(value, "US"),
      "Please enter a valid phone number.",
    ),
});

type ProfileValues = z.infer<typeof profileSchema>;

const passwordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please re-enter your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type PasswordValues = z.infer<typeof passwordSchema>;

const saveButtonClass =
  "inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze disabled:cursor-not-allowed disabled:opacity-60";

export function ProfilePageContent() {
  const { user, configured, demo } = useAccountSession();
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const metadataPhone =
    typeof user?.user_metadata?.phone === "string"
      ? user.user_metadata.phone
      : "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    values: {
      name: user ? displayNameOf(user) : "",
      phone: metadataPhone,
    },
  });

  const onSubmit = async (values: ProfileValues) => {
    if (saving) return;
    setSaving(true);
    setNotice(null);
    setError(null);
    try {
      if (!configured && demo) {
        updateDemoProfile(values.name, values.phone);
      } else {
        await updateProfileMetadata(values.name, values.phone);
      }
      setNotice("Your personal information has been updated.");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <AccountLayout active="profile">
      <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
        Your Account
      </p>
      <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
        Personal Information
      </h1>
      <p className="mt-3 text-[13.5px] text-espresso/75">
        Manage your personal details.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-10 max-w-[560px]"
      >
        <div className="space-y-6">
          <div>
            <label htmlFor="profile-name" className={authLabelClass}>
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "profile-name-error" : undefined}
              className={authInputClass(errors.name?.message)}
              {...register("name")}
            />
            <AuthFieldError
              id="profile-name-error"
              message={errors.name?.message}
            />
          </div>

          <div>
            <label htmlFor="profile-email" className={authLabelClass}>
              Email Address
            </label>
            <input
              id="profile-email"
              type="email"
              value={user?.email ?? ""}
              readOnly
              aria-readonly="true"
              autoComplete="email"
              className={cn(
                authInputClass(),
                "cursor-not-allowed text-espresso/60",
              )}
            />
            <p className="mt-1.5 text-[11px] text-bronze">
              Your sign-in email can&apos;t be changed here. Contact us if you
              need help accessing this account.
            </p>
          </div>

          <div>
            <label htmlFor="profile-phone" className={authLabelClass}>
              Phone Number (optional)
            </label>
            <input
              id="profile-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="Enter your phone number"
              aria-invalid={!!errors.phone}
              aria-describedby={
                errors.phone ? "profile-phone-error" : undefined
              }
              className={authInputClass(errors.phone?.message)}
              {...register("phone")}
            />
            <AuthFieldError
              id="profile-phone-error"
              message={errors.phone?.message}
            />
          </div>
        </div>

        {notice && (
          <p
            role="status"
            className="mt-6 flex items-center gap-2 rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] text-espresso"
          >
            <Check className="size-4 shrink-0 text-bronze" aria-hidden="true" />
            {notice}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mt-6 rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] leading-relaxed text-espresso"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className={cn(saveButtonClass, "mt-8")}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </AccountLayout>
  );
}

export function SettingsPageContent() {
  const router = useRouter();
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: PasswordValues) => {
    if (saving) return;
    setSaving(true);
    setNotice(null);
    setError(null);
    try {
      await updatePassword(values.password);
      setNotice("Your password has been updated.");
      reset({ password: "", confirmPassword: "" });
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace("/");
    router.refresh();
  };

  return (
    <AccountLayout active="settings">
      <p className="text-[11px] font-medium tracking-[0.24em] text-bronze uppercase">
        Your Account
      </p>
      <h1 className="mt-3 font-display text-[40px] leading-[1.05] text-espresso lg:text-[48px]">
        Account Settings
      </h1>
      <p className="mt-3 text-[13.5px] text-espresso/75">
        Password and security settings for your account.
      </p>

      <section
        aria-labelledby="settings-password-heading"
        className="mt-12 max-w-[560px]"
      >
        <h2
          id="settings-password-heading"
          className="font-display text-[26px] text-espresso"
        >
          Password &amp; Security
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6">
          <div className="space-y-6">
            <div>
              <PasswordField
                id="settings-password"
                label="New Password"
                placeholder="Create a password."
                autoComplete="new-password"
                error={errors.password?.message}
                registration={register("password")}
              />
              <p className="mt-1.5 text-[11px] text-bronze">
                At least 6 characters.
              </p>
            </div>
            <div>
              <PasswordField
                id="settings-confirm"
                label="Confirm New Password"
                placeholder="Re-enter your password."
                autoComplete="new-password"
                error={errors.confirmPassword?.message}
                registration={register("confirmPassword")}
              />
            </div>
          </div>

          {notice && (
            <p
              role="status"
              className="mt-6 flex items-center gap-2 rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] text-espresso"
            >
              <Check
                className="size-4 shrink-0 text-bronze"
                aria-hidden="true"
              />
              {notice}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="mt-6 rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] leading-relaxed text-espresso"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className={cn(saveButtonClass, "mt-8")}
          >
            {saving ? "Updating..." : "Change Password"}
          </button>
        </form>
      </section>

      <section
        aria-labelledby="settings-signout-heading"
        className="mt-14 max-w-[560px] border-t border-champagne/60 pt-10"
      >
        <h2
          id="settings-signout-heading"
          className="font-display text-[26px] text-espresso"
        >
          Sign Out
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-espresso/75">
          Signing out will return you to the homepage. Your bag and wishlist
          stay saved on this device.
        </p>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-full border border-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.08em] text-espresso uppercase transition-colors duration-300 hover:bg-beige"
        >
          Sign Out
        </button>
        <p className="mt-8 text-[12px] text-bronze">
          Need help with your account?{" "}
          <Link
            href="/contact"
            className="underline underline-offset-4 transition-colors hover:text-espresso"
          >
            Contact us
          </Link>
          .
        </p>
      </section>
    </AccountLayout>
  );
}
