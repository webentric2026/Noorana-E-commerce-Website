"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { getDemoUser, isDemoAuthEnabled, subscribeDemoAuth } from "@/lib/demoAuth";

/**
 * Redirects away from auth pages when a session already exists
 * (Supabase session, or the browser-local demo account in demo mode).
 */
export function useRedirectIfAuthenticated(redirectTo: string) {
  const router = useRouter();

  useEffect(() => {
    if (isDemoAuthEnabled() && getDemoUser()) {
      router.replace(redirectTo);
      return;
    }

    const unsubscribeDemo = subscribeDemoAuth(() => {
      if (getDemoUser()) router.replace(redirectTo);
    });

    const client = getSupabaseBrowserClient();
    if (!client) {
      return unsubscribeDemo;
    }
    let active = true;

    client.auth.getSession().then(({ data }) => {
      if (active && data.session) router.replace(redirectTo);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (session) router.replace(redirectTo);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
      unsubscribeDemo();
    };
  }, [redirectTo, router]);
}
