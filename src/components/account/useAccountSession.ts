"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { User } from "@supabase/supabase-js";
import {
  getSupabaseBrowserClient,
  isSupabaseEnvConfigured,
} from "@/lib/supabase/client";
import {
  demoUserToAuthUser,
  getDemoUserSnapshot,
  isDemoAuthEnabled,
  subscribeDemoAuth,
  type DemoUser,
} from "@/lib/demoAuth";

export interface AccountSession {
  configured: boolean;
  /** True when the effective session is the frontend demo account. */
  demo: boolean;
  checking: boolean;
  user: User | null;
}

/**
 * Current session for account pages: Supabase Auth when configured,
 * otherwise the browser-local demo account (when demo auth is enabled).
 * `checking` is true only while the initial Supabase lookup is pending.
 */
export function useAccountSession(): AccountSession {
  const configured = isSupabaseEnvConfigured();
  const demo = !configured && isDemoAuthEnabled();
  const [supabaseUser, setSupabaseUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(configured);

  const demoRaw = useSyncExternalStore(
    subscribeDemoAuth,
    getDemoUserSnapshot,
    () => null,
  );

  const demoUser = useMemo<DemoUser | null>(() => {
    if (!demoRaw) return null;
    try {
      const parsed = JSON.parse(demoRaw) as DemoUser;
      return parsed && parsed.email ? parsed : null;
    } catch {
      return null;
    }
  }, [demoRaw]);

  useEffect(() => {
    if (!configured) return;
    const client = getSupabaseBrowserClient();
    if (!client) return;
    let active = true;
    client.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSupabaseUser(data.session?.user ?? null);
      setChecking(false);
    });
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setSupabaseUser(session?.user ?? null);
      setChecking(false);
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [configured]);

  return {
    configured,
    demo,
    checking: configured ? checking : false,
    user: configured
      ? supabaseUser
      : demoUser
        ? demoUserToAuthUser(demoUser)
        : null,
  };
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}
