import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: { absolute: "Sign In | House of Nooranaa" },
  description: "Sign in to your House of Nooranaa account.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[900px] px-5 py-16 sm:px-6 lg:px-10">
          <p className="text-[13px] text-bronze">Loading…</p>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
