import type { AuthError, User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  clearDemoSession,
  createDemoUser,
  demoUserToAuthUser,
  getDemoUser,
  isDemoAuthEnabled,
  signInDemoUser,
  updateDemoPassword,
} from "@/lib/demoAuth";

/**
 * Email/password authentication via Supabase Auth (single client in
 * lib/supabase/client). All failures are mapped to friendly,
 * non-technical messages — raw provider errors are never shown to
 * customers. When Supabase env vars are not configured, every helper
 * throws AuthUnavailableError so forms can say so honestly instead
 * of pretending to succeed.
 */

export class AuthUnavailableError extends Error {
  constructor() {
    super("Accounts are not available yet.");
    this.name = "AuthUnavailableError";
  }
}

/** Only safe internal paths (no protocol-relative or external URLs). */
export function safeRedirectPath(
  next: string | null | undefined,
  fallback = "/",
): string {
  if (!next) return fallback;
  if (
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.startsWith("/\\") &&
    !next.includes("://")
  ) {
    const path = next.split("?")[0];
    if (path === "/login" || path === "/signup") return fallback;
    return next;
  }
  return fallback;
}

function friendlyError(
  error: AuthError,
  context: "login" | "signup" | "reset" | "update",
): string {
  const code = error.code ?? "";
  const message = error.message.toLowerCase();
  if (
    code === "invalid_credentials" ||
    message.includes("invalid login credentials")
  ) {
    return "Unable to sign in. Please check your email and password.";
  }
  if (
    code === "email_not_confirmed" ||
    message.includes("email not confirmed")
  ) {
    return "Please confirm your email before signing in. Check your inbox for the confirmation link.";
  }
  if (
    code === "user_already_exists" ||
    message.includes("already registered") ||
    message.includes("already exists")
  ) {
    return "An account with this email already exists. Please sign in instead.";
  }
  if (code === "weak_password" || message.includes("password")) {
    return "Please choose a stronger password (at least 6 characters).";
  }
  if (code === "over_email_send_rate_limit" || message.includes("rate limit")) {
    return "Too many attempts just now. Please wait a moment and try again.";
  }
  if (context === "login") {
    return "Unable to sign in. Please check your details and try again.";
  }
  return "Something went wrong. Please try again.";
}

function requireClient() {
  const client = getSupabaseBrowserClient();
  if (!client) throw new AuthUnavailableError();
  return client;
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<User> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    if (isDemoAuthEnabled()) {
      return demoUserToAuthUser(await signInDemoUser(email, password));
    }
    throw new AuthUnavailableError();
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw new Error(friendlyError(error, "login"));
  if (!data.user) throw new Error("Unable to sign in. Please try again.");
  return data.user;
}

export interface SignUpOutcome {
  /** Present only when email confirmation is disabled and a session exists. */
  user: User | null;
  needsConfirmation: boolean;
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string,
): Promise<SignUpOutcome> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    if (isDemoAuthEnabled()) {
      const demo = await createDemoUser({ name, email, password });
      return { user: demoUserToAuthUser(demo), needsConfirmation: false };
    }
    throw new AuthUnavailableError();
  }
  const origin = window.location.origin;
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: { full_name: name.trim() },
      emailRedirectTo: `${origin}/login`,
    },
  });
  if (error) throw new Error(friendlyError(error, "signup"));
  return {
    user: data.session ? data.user : null,
    needsConfirmation: !data.session,
  };
}

export async function sendPasswordReset(email: string): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    // Demo mode: simulate the request (no email exists/sends); the UI
    // shows the same generic message either way.
    if (isDemoAuthEnabled()) return;
    throw new AuthUnavailableError();
  }
  const origin = window.location.origin;
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${origin}/auth/reset-password`,
  });
  if (error) throw new Error(friendlyError(error, "reset"));
}

export async function updatePassword(newPassword: string): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    if (isDemoAuthEnabled() && getDemoUser()) {
      await updateDemoPassword(newPassword);
      return;
    }
    throw new AuthUnavailableError();
  }
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  if (error) throw new Error(friendlyError(error, "update"));
}

export async function updateProfileMetadata(
  fullName: string,
  phone: string,
): Promise<void> {
  const supabase = requireClient();
  const { error } = await supabase.auth.updateUser({
    data: {
      full_name: fullName.trim(),
      phone: phone.trim() || null,
    },
  });
  if (error) throw new Error(friendlyError(error, "update"));
}

export async function signOut(): Promise<void> {
  clearDemoSession();
  const client = getSupabaseBrowserClient();
  if (!client) return;
  await client.auth.signOut();
}

export function displayNameOf(user: User): string {
  const fullName =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : "";
  return fullName || user.email?.split("@")[0] || "Your account";
}
