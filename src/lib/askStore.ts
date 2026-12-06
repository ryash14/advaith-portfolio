"use client";

import { useSyncExternalStore } from "react";

/** Open state of the Ask sidebar; mirrored on <html data-ask> so CSS can make room for it. */
let open = false;
const listeners = new Set<() => void>();

export function setAsk(next: boolean) {
  if (next === open) return;
  open = next;
  document.documentElement.dataset.ask = next ? "open" : "";
  listeners.forEach((l) => l());
}

export const toggleAsk = () => setAsk(!open);

export const useAskOpen = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => open,
    () => false,
  );
