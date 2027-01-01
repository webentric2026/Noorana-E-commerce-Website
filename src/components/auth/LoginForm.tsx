"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
  signInWithEmail,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeRedirectPath(searchParams.get("next"));
  const resetDone = searchParams.get("reset") === "success";
  useRedirectIfAuthenticated(next);

  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: LoginValues) => {
    if (submitting) return;
    setSubmitting(true);
    setFormError(null);
    try {
      await signInWithEmail(values.email, values.password);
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
      heading="Welcome Back"
      supporting="Please enter your details to continue."
      footer={
        <p className="text-center text-[13px] text-espresso/75">
          Don&apos;t have an account?{" "}
          <Link
            href={
              next === "/"
                ? "/signup"
                : `/signup?next=${encodeURIComponent(next)}`
            }
            className="font-medium text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
          >
            Create Account
          </Link>
        </p>
      }
    >
      <DemoAuthNotice />
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {resetDone && (
          <p
            role="status"
            className="mb-6 rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] leading-relaxed text-espresso"
          >
            Your password has been updated. Please sign in with your new
            password.
          </p>
        )}

        <div className="space-y-6">
          <div>
            <label htmlFor="login-email" className={authLabelClass}>
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="Enter your email address."
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              className={authInputClass(errors.email?.message)}
              {...register("email")}
            />
            <AuthFieldError
              id="login-email-error"
              message={errors.email?.message}
            />
          </div>

          <div>
            <PasswordField
              id="login-password"
              label="Password"
              placeholder="Enter your password."
              autoComplete="current-password"
              error={errors.password?.message}
              registration={register("password")}
            />
            <div className="mt-2 text-right">
              <Link
                href="/forgot-password"
                className="text-[12px] text-bronze underline-offset-4 transition-colors hover:text-espresso hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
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
            {submitting ? "Signing In..." : "Sign In"}
          </AuthSubmitButton>
        </div>
      </form>
    </AuthLayout>
  );
}
