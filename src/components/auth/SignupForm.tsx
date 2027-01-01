"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import {
  AuthFieldError,
  AuthSubmitButton,
  DemoAuthNotice,
  PasswordField,
  authInputClass,
  authLabelClass,
} from "@/components/auth/authFields";
import { useRedirectIfAuthenticated } from "@/components/auth/useRedirectIfAuthenticated";
import {
  AuthUnavailableError,
  safeRedirectPath,
  signUpWithEmail,
} from "@/lib/auth";

const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Please enter your full name.")
      .max(100, "Please keep your name under 100 characters."),
    email: z
      .string()
      .trim()
      .min(1, "Please enter your email address.")
      .email("Please enter a valid email address."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please re-enter your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type SignupValues = z.infer<typeof signupSchema>;

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeRedirectPath(searchParams.get("next"));
  useRedirectIfAuthenticated(next);

  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: SignupValues) => {
    if (submitting) return;
    setSubmitting(true);
    setFormError(null);
    try {
      const outcome = await signUpWithEmail(
        values.name,
        values.email,
        values.password,
      );
      if (outcome.needsConfirmation) {
        setAwaitingConfirmation(true);
        setSubmitting(false);
        return;
      }
      router.replace(next);
      router.refresh();
    } catch (error) {
      setSubmitting(false);
      setFormError(
        error instanceof AuthUnavailableError
          ? "Accounts are not available yet. Please check back soon, or contact us at hello@nooranaa.com."
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <AuthLayout
      heading="Create Your Account"
      supporting="Join House of Nooranaa and make every moment yours."
      footer={
        <p className="text-center text-[13px] text-espresso/75">
          Already have an account?{" "}
          <Link
            href={
              next === "/"
                ? "/login"
                : `/login?next=${encodeURIComponent(next)}`
            }
            className="font-medium text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
          >
            Sign In
          </Link>
        </p>
      }
    >
      {awaitingConfirmation ? (
        <div role="status" className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-satin-gold text-bronze">
            <Check className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[14px] leading-relaxed font-medium text-espresso">
              Please check your email to confirm your account.
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-espresso/75">
              We&apos;ve sent a confirmation link to your email address. Once
              confirmed, you can sign in and continue.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block text-[12px] font-medium tracking-[0.04em] text-bronze underline underline-offset-4 transition-colors hover:text-espresso"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      ) : (
        <>
          <DemoAuthNotice />
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-6">
              <div>
                <label htmlFor="signup-name" className={authLabelClass}>
                  Your Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name."
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? "signup-name-error" : undefined
                  }
                  className={authInputClass(errors.name?.message)}
                  {...register("name")}
                />
                <AuthFieldError
                  id="signup-name-error"
                  message={errors.name?.message}
                />
              </div>

              <div>
                <label htmlFor="signup-email" className={authLabelClass}>
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="Enter your email address."
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? "signup-email-error" : undefined
                  }
                  className={authInputClass(errors.email?.message)}
                  {...register("email")}
                />
                <AuthFieldError
                  id="signup-email-error"
                  message={errors.email?.message}
                />
              </div>

              <div>
                <PasswordField
                  id="signup-password"
                  label="Password"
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
                  id="signup-confirm"
                  label="Confirm Password"
                  placeholder="Re-enter your password."
                  autoComplete="new-password"
                  error={errors.confirmPassword?.message}
                  registration={register("confirmPassword")}
                />
              </div>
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
                {submitting ? "Creating Account..." : "Create Account"}
              </AuthSubmitButton>
            </div>

            <p className="mt-4 text-center text-[11.5px] leading-relaxed text-bronze">
              By creating an account, you agree to our{" "}
              <Link
                href="/terms"
                className="underline underline-offset-4 transition-colors hover:text-espresso"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="underline underline-offset-4 transition-colors hover:text-espresso"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
