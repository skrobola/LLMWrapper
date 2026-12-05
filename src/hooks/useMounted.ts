"use client";

import { useSyncExternalStore } from "react";

/** Avoid hydration mismatches for browser-only values (theme, relative dates). */
export function useMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
