"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SimplePage } from "@/components/SimplePage";

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

type LoginValues = z.infer<typeof loginSchema>;

const fieldClass =
  "h-11 w-full rounded-xl border border-champagne bg-ivory px-4 text-sm text-espresso transition-colors duration-200 outline-none placeholder:text-bronze focus:border-satin-gold";
const labelClass =
  "mb-2 block text-[11px] font-medium tracking-[0.08em] text-espresso uppercase";
const errorClass = "mt-1.5 block text-xs text-bronze";

export default function LoginPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = () => {
    // Accounts are enabled with Supabase Auth in the backend phase;
    // no credentials are processed or stored by this placeholder form.
    setNotice("Sign-in will be available soon. Please check back shortly.");
  };

  return (
    <SimplePage
      eyebrow="Account"
      title="Sign In"
      description="Access your orders and saved pieces."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-10 max-w-md rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-7 sm:px-8"
      >
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <span id="email-error" role="alert" className={errorClass}>
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="mt-5">
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className={fieldClass}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
          {errors.password && (
            <span id="password-error" role="alert" className={errorClass}>
              {errors.password.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="mt-7 w-full cursor-pointer rounded-full bg-espresso px-6 py-3.5 text-[12px] font-medium tracking-[0.06em] text-ivory uppercase transition-colors duration-200 hover:bg-bronze"
        >
          Sign In
        </button>

        {notice && (
          <p role="status" className="mt-5 text-center text-sm text-bronze">
            {notice}
          </p>
        )}
      </form>
    </SimplePage>
  );
}
