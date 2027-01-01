"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";
import { isSupabaseEnvConfigured } from "@/lib/supabase/client";
import { isDemoAuthEnabled } from "@/lib/demoAuth";

/** Visible only in frontend demo mode (Supabase not configured). */
export function DemoAuthNotice() {
  if (!isDemoAuthEnabled() || isSupabaseEnvConfigured()) return null;
  return (
    <p
      role="note"
      className="mb-6 rounded-md border border-dashed border-bronze/50 bg-beige/40 px-4 py-3 text-[12px] leading-relaxed text-bronze"
    >
      <span className="font-semibold tracking-[0.08em] uppercase">
        Demo mode&nbsp;
      </span>
      Accounts here are stored only in this browser for frontend testing. No
      real account is created and no email is sent.
    </p>
  );
}

export const authLabelClass =
  "block text-[12px] font-medium tracking-[0.04em] text-espresso/80";

export function authInputClass(error?: string) {
  return cn(
    "mt-1 w-full border-b bg-transparent py-2.5 text-[15px] text-espresso transition-colors duration-200 outline-none placeholder:text-espresso/35 focus:border-satin-gold",
    error ? "border-satin-gold" : "border-bronze/40 hover:border-bronze/70",
  );
}

export function AuthFieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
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

interface PasswordFieldProps {
  id: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

/** Password input with an accessible show/hide toggle. */
export function PasswordField({
  id,
  label,
  placeholder,
  autoComplete,
  error,
  registration,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className={authLabelClass}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(authInputClass(error), "pr-10")}
          {...registration}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute top-1/2 right-0 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-bronze transition-colors hover:text-espresso focus-visible:ring-2 focus-visible:ring-satin-gold focus-visible:outline-none"
        >
          {visible ? (
            <EyeOff className="size-[18px]" aria-hidden="true" />
          ) : (
            <Eye className="size-[18px]" aria-hidden="true" />
          )}
        </button>
      </div>
      <AuthFieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function AuthSubmitButton({
  children,
  disabled,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[4px] bg-espresso px-8 py-4 text-[12px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}
