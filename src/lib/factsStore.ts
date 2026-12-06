"use client";

import { useSyncExternalStore } from "react";
import { facts } from "@/content/facts";

type State = { current: number; seen: number[] };

/** Shared by the hero popover and the About card so the "n of N found" count agrees. */
let state: State = { current: 0, seen: [0] };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function roll() {
  const pool = facts.map((_, i) => i).filter((i) => !state.seen.includes(i));
  const choices = pool.length ? pool : facts.map((_, i) => i).filter((i) => i !== state.current);
  const next = choices[Math.floor(Math.random() * choices.length)];
  state = { current: next, seen: state.seen.includes(next) ? state.seen : [...state.seen, next] };
  emit();
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const server: State = { current: 0, seen: [0] };

export const useFacts = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => server,
  );
