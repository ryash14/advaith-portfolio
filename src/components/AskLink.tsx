"use client";

import type { ReactNode } from "react";
import { setAsk } from "@/lib/askStore";

/** A button that opens the Ask sidebar from anywhere. */
export function AskLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => setAsk(true)}>
      {children}
    </button>
  );
}
