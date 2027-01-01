"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import {
  AuthFieldError,
  AuthSubmitButton,
  DemoAuthNotice,
  authInputClass,
  authLabelClass,
} from "@/components/auth/authFields";
import { AuthUnavailableError, sendPasswordReset } from "@/lib/auth";

const forgotSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: ForgotValues) => {
    if (submitting) return;
    setSubmitting(true);
    setFormError(null);
    try {
      await sendPasswordReset(values.email);
      // Deliberately generic: never reveal whether an account exists.
      setSent(true);
    } catch (error) {
      setFormError(
        error instanceof AuthUnavailableError
          ? "Password reset is not available yet. Please contact us at hello@nooranaa.com for help."
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      heading="Forgot Your Password?"
      supporting="Enter your email address and we'll send you instructions to reset your password."
      footer={
        <p className="text-center text-[13px] text-espresso/75">
          <Link
            href="/login"
            className="font-medium text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
          >
            Back to Sign In
          </Link>
        </p>
      }
    >
      {sent ? (
        <div role="status" className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-satin-gold text-bronze">
            <Check className="size-4" aria-hidden="true" />
          </span>
          <p className="text-[13.5px] leading-relaxed text-espresso">
            If an account exists with this email address, password reset
            instructions will be sent.
          </p>
        </div>
      ) : (
        <>
          <DemoAuthNotice />
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div>
              <label htmlFor="forgot-email" className={authLabelClass}>
                Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="Enter your email address."
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? "forgot-email-error" : undefined
                }
                className={authInputClass(errors.email?.message)}
                {...register("email")}
              />
              <AuthFieldError
                id="forgot-email-error"
                message={errors.email?.message}
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="mt-6 rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] leading-relaxed text-espresso"
              >
                {formError}
              </p>
            )}

            <div className="mt-8">
              <AuthSubmitButton disabled={submitting}>
                {submitting ? "Sending..." : "Send Reset Link"}
              </AuthSubmitButton>
            </div>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
