"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { submitContactEnquiry } from "@/lib/contact";

const phoneDigits = (value: string) => value.replace(/\D/g, "");

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(254, "Please keep your email under 254 characters."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (/^[+()\-.\s0-9]+$/.test(value) &&
          phoneDigits(value).length >= 7 &&
          phoneDigits(value).length <= 15),
      "Please enter a valid phone number.",
    ),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(5000, "Please keep your message under 5000 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const labelClass =
  "block text-[12px] font-medium tracking-[0.04em] text-espresso/80";

function inputClass(error?: string) {
  return `mt-1 w-full border-b bg-transparent py-2.5 text-[15px] text-espresso transition-colors duration-200 outline-none placeholder:text-espresso/35 focus:border-satin-gold lg:py-2 ${
    error ? "border-satin-gold" : "border-bronze/40 hover:border-bronze/70"
  }`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[12px] font-medium text-bronze">
      {message}
    </p>
  );
}

const BUTTON_TEXT: Record<SubmitStatus, string> = {
  idle: "Let's Talk",
  submitting: "Sending...",
  success: "Message Sent",
  error: "Try Again",
};

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: ContactValues) => {
    if (status === "submitting" || status === "success") return;
    setStatus("submitting");
    try {
      await submitContactEnquiry({
        name: values.name,
        email: values.email,
        phone: values.phone ? values.phone : undefined,
        message: values.message,
        submittedAt: new Date().toISOString(),
      });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const submitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-10 lg:mt-6"
    >
      <div className="space-y-7 lg:space-y-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your Name
            <span aria-hidden="true" className="text-satin-gold">
              *
            </span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass(errors.name?.message)}
            {...register("name")}
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>

        <div className="grid gap-7 sm:grid-cols-2 sm:gap-x-6 lg:gap-4">
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Your Email
              <span aria-hidden="true" className="text-satin-gold">
                *
              </span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              className={inputClass(errors.email?.message)}
              {...register("email")}
            />
            <FieldError
              id="contact-email-error"
              message={errors.email?.message}
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className={labelClass}>
              Your Phone Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              aria-invalid={!!errors.phone}
              aria-describedby={
                errors.phone ? "contact-phone-error" : undefined
              }
              className={inputClass(errors.phone?.message)}
              {...register("phone")}
            />
            <FieldError
              id="contact-phone-error"
              message={errors.phone?.message}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Your Message
            <span aria-hidden="true" className="text-satin-gold">
              *
            </span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Tell us how we can help you."
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className={`${inputClass(errors.message?.message)} resize-y lg:h-[72px]`}
            {...register("message")}
          />
          <FieldError
            id="contact-message-error"
            message={errors.message?.message}
          />
        </div>
      </div>

      <div className="mt-9 lg:mt-6">
        <button
          type="submit"
          disabled={submitting || status === "success"}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-espresso px-10 py-3.5 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition-colors duration-300 hover:bg-bronze disabled:cursor-not-allowed disabled:opacity-70"
        >
          {BUTTON_TEXT[status]}
        </button>

        {status === "success" && (
          <div role="status" className="mt-6 flex items-start gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-satin-gold text-bronze">
              <Check className="size-3.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13.5px] leading-relaxed text-espresso">
                Thank you for reaching out. Your message has been received, and
                our team will get back to you.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 text-[12px] font-medium tracking-[0.04em] text-bronze underline underline-offset-4 transition-colors hover:text-espresso"
              >
                Send another message
              </button>
            </div>
          </div>
        )}

        {status === "error" && (
          <p
            role="alert"
            className="mt-6 max-w-[480px] text-[13.5px] leading-relaxed text-bronze"
          >
            We couldn&apos;t send your message just now. Please try again, or
            reach us directly at hello@nooranaa.com or +91 93157 03428.
          </p>
        )}
      </div>
    </form>
  );
}
