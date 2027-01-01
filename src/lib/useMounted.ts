import { useSyncExternalStore } from "react";

/**
 * True after hydration (client-only state such as zustand-persisted
 * localStorage is safe to render). Server snapshot is false, so SSR
 * renders a neutral loading state without hydration mismatches.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
