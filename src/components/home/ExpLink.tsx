"use client";

import type { ReactNode } from "react";
import { goToExperience, type ExpView } from "@/lib/expStore";

/** A link into the Experience section that also applies a filter or selects a role. */
export function ExpLink({
  view,
  className,
  children,
  ...rest
}: {
  view: Partial<ExpView>;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-describedby"?: string;
}) {
  const q = new URLSearchParams();
  if (view.lane && view.lane !== "all") q.set("exp", view.lane);
  if (view.role) q.set("role", view.role);
  const href = `/${q.size ? `?${q}` : ""}#experience`;
  return (
    <a
      href={href}
      className={className}
      onClick={(ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        goToExperience(view);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
