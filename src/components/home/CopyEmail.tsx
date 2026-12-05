"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "../Icons";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <span style={{ display: "inline-flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <a className="btn btn-primary" href={`mailto:${email}`}>
        {email}
      </a>
      <button
        type="button"
        className="btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {}
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
      </button>
    </span>
  );
}
