import type { User } from "@supabase/supabase-js";
import { isSupabaseEnvConfigured } from "@/lib/supabase/client";

/**
 * Frontend-only demo authentication for local testing.
 *
 * Enabled when Supabase env vars are not configured, in development,
 * or when NEXT_PUBLIC_DEMO_AUTH=true. The demo account lives ONLY in
 * this browser's localStorage (password stored as a SHA-256 hash,
 * never plain text) and is clearly labelled demo in the UI. It must
 * never be treated as a real account: no email is sent, nothing is
 * synced server-side, and demo orders/addresses stay local.
 */

export interface DemoUser {
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  createdAt: string;
}

export const DEMO_AUTH_STORAGE_KEY = "nooranaa-demo-auth-user";
export const DEMO_AUTH_EVENT = "nooranaa-demo-auth-change";

export function isDemoAuthEnabled(): boolean {
  return (
    process.env.NEXT_PUBLIC_DEMO_AUTH === "true" ||
    process.env.NODE_ENV === "development" ||
    !isSupabaseEnvConfigured()
  );
}

export function getDemoUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoUser;
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

function saveDemoUser(user: DemoUser): void {
  window.localStorage.setItem(DEMO_AUTH_STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(DEMO_AUTH_EVENT));
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(DEMO_AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event(DEMO_AUTH_EVENT));
}

/** Subscribe to demo-session changes (same-tab events + cross-tab storage). */
export function subscribeDemoAuth(onChange: () => void): () => void {
  window.addEventListener(DEMO_AUTH_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(DEMO_AUTH_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function getDemoUserSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(DEMO_AUTH_STORAGE_KEY);
}

async function hashPassword(password: string): Promise<string> {
  try {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(password),
    );
    return [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    // Fallback for non-secure contexts (demo only).
    let hash = 5381;
    for (let i = 0; i < password.length; i++) {
      hash = (hash * 33) ^ password.charCodeAt(i);
    }
    return `demo-fallback-${(hash >>> 0).toString(16)}`;
  }
}

function nameFromEmail(email: string): string {
  const base = email
    .split("@")[0]
    .replace(/[._-]+/g, " ")
    .trim();
  return base ? base.replace(/\b\w/g, (c) => c.toUpperCase()) : "Demo Customer";
}

export async function createDemoUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<DemoUser> {
  const email = input.email.trim().toLowerCase();
  const existing = getDemoUser();
  if (existing && existing.email.toLowerCase() === email) {
    throw new Error(
      "An account with this email already exists. Please sign in instead.",
    );
  }
  const user: DemoUser = {
    name: input.name.trim(),
    email,
    passwordHash: await hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  saveDemoUser(user);
  return user;
}

/**
 * Demo sign-in: verifies against the stored demo account when one
 * exists for this email; otherwise creates a demo session from the
 * entered email so login can be tested standalone (demo only).
 */
export async function signInDemoUser(
  email: string,
  password: string,
): Promise<DemoUser> {
  const normalized = email.trim().toLowerCase();
  const existing = getDemoUser();
  if (!existing) {
    const user: DemoUser = {
      name: nameFromEmail(normalized),
      email: normalized,
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    saveDemoUser(user);
    return user;
  }
  if (existing.email.toLowerCase() !== normalized) {
    throw new Error(
      "No demo account found for this email. Please create an account first.",
    );
  }
  const passwordHash = await hashPassword(password);
  if (passwordHash !== existing.passwordHash) {
    throw new Error("Unable to sign in. Please check your email and password.");
  }
  return existing;
}

export async function updateDemoPassword(newPassword: string): Promise<void> {
  const existing = getDemoUser();
  if (!existing) {
    throw new Error("Something went wrong. Please try again.");
  }
  saveDemoUser({
    ...existing,
    passwordHash: await hashPassword(newPassword),
  });
}

export function updateDemoProfile(name: string, phone: string): void {
  const existing = getDemoUser();
  if (!existing) {
    throw new Error("Something went wrong. Please try again.");
  }
  saveDemoUser({
    ...existing,
    name: name.trim(),
    phone: phone.trim() || undefined,
  });
}

/** Map the demo record onto the Supabase User shape the UI consumes. */
export function demoUserToAuthUser(demo: DemoUser): User {
  return {
    id: `demo-${demo.email}`,
    email: demo.email,
    user_metadata: { full_name: demo.name, phone: demo.phone ?? null },
    app_metadata: {},
    aud: "authenticated",
    created_at: demo.createdAt,
  } as unknown as User;
}
