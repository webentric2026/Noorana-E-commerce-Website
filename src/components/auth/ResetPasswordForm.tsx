"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import {
  AuthSubmitButton,
  DemoAuthNotice,
  PasswordField,
} from "@/components/auth/authFields";
import { updatePassword } from "@/lib/auth";
import { useMounted } from "@/lib/useMounted";
import { useAccountSession } from "@/components/account/useAccountSession";

const resetSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please re-enter your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type ResetValues = z.infer<typeof resetSchema>;

export function ResetPasswordForm() {
  const router = useRouter();
  const mounted = useMounted();
  const { user, checking } = useAccountSession();
  const hasSession = Boolean(user);
  const [saved, setSaved] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: ResetValues) => {
    if (submitting) return;
    setSubmitting(true);
    setFormError(null);
    try {
      await updatePassword(values.password);
      setSaved(true);
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      heading="Set a New Password"
      supporting="Choose a new password for your House of Nooranaa account."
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
      {!mounted || checking ? (
        <p className="text-[13px] text-bronze">Checking your reset link…</p>
      ) : saved ? (
        <div role="status" className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-satin-gold text-bronze">
            <Check className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[14px] leading-relaxed font-medium text-espresso">
              Your password has been updated.
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-espresso/75">
              You can now sign in with your new password.
            </p>
            <button
              type="button"
              onClick={() => {
                router.push("/login?reset=success");
                router.refresh();
              }}
              className="mt-4 inline-block text-[12px] font-medium tracking-[0.04em] text-bronze underline underline-offset-4 transition-colors hover:text-espresso"
            >
              Continue to Sign In
            </button>
          </div>
        </div>
      ) : !hasSession ? (
        <p
          role="alert"
          className="rounded-md border border-champagne bg-beige/40 px-4 py-3 text-[12.5px] leading-relaxed text-espresso"
        >
          This password reset link is invalid or has expired. Please request a
          new one from the{" "}
          <Link
            href="/forgot-password"
            className="font-medium text-espresso underline underline-offset-4"
          >
            Forgot Password
          </Link>{" "}
          page.
        </p>
      ) : (
        <>
          <DemoAuthNotice />
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-6">
              <div>
                <PasswordField
                  id="reset-password"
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
                  id="reset-confirm"
                  label="Confirm New Password"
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
                {submitting ? "Updating..." : "Update Password"}
              </AuthSubmitButton>
            </div>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
