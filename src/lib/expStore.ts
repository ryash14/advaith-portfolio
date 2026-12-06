"use client";

import { useSyncExternalStore } from "react";

/**
 * The Experience filter and selected role live in the URL (?exp=internships&role=drdo) so a
 * hero metric, an achievement card or a shared link can land on an exact view.
 * Read through useSyncExternalStore: the server renders the default, the client then picks it up.
 */
const CHANGE = "exp-change";
export type Lane = "all" | "internships" | "research" | "industry" | "leadership";
export const LANES: Lane[] = ["all", "internships", "research", "industry", "leadership"];

export type ExpView = { lane: Lane; role: string | null };

let cache: ExpView = { lane: "all", role: null };
const SERVER: ExpView = cache;

function read(): ExpView {
  const q = new URLSearchParams(window.location.search);
  const l = q.get("exp");
  const lane = (LANES as string[]).includes(l ?? "") ? (l as Lane) : "all";
  const role = q.get("role");
  if (cache.lane !== lane || cache.role !== role) cache = { lane, role };
  return cache;
}

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(CHANGE, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(CHANGE, cb);
  };
}

export function useExpView(): ExpView {
  return useSyncExternalStore(subscribe, read, () => SERVER);
}

/** Update the view; `role` null clears the selected role. */
export function setExpView(next: Partial<ExpView>) {
  const url = new URL(window.location.href);
  const cur = read();
  const lane = next.lane ?? cur.lane;
  const role = "role" in next ? next.role ?? null : cur.role;
  if (lane === "all") url.searchParams.delete("exp");
  else url.searchParams.set("exp", lane);
  if (role) url.searchParams.set("role", role);
  else url.searchParams.delete("role");
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE));
}

/** Jump to Experience with a view applied, from anywhere on the home page. */
export function goToExperience(next: Partial<ExpView>) {
  setExpView(next);
  const el = document.getElementById("experience");
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `${location.pathname}${location.search}#experience`);
}
