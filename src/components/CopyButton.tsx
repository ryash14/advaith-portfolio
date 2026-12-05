"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CopyButton.module.css";

/**
 * Inline copy control: the label crossfades to "Copied" and the icon draws a
 * check. No toast; the change is announced through a polite live region.
 */
export function CopyButton({
  text,
  label,
  copiedLabel = "Copied",
  className,
  describedBy,
}: {
  text: string;
  label: string;
  copiedLabel?: string;
  className?: string;
  describedBy?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className={`action ${styles.copy} ${className ?? ""}`}
      data-copied={copied || undefined}
      aria-describedby={describedBy}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          return;
        }
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 1600);
      }}
    >
      <svg className={styles.icon} width="12" height="12" viewBox="0 0 12 12" aria-hidden>
        <rect className={styles.sheet} x="3.5" y="3.5" width="7" height="7" rx="1" />
        <path className={styles.sheet} d="M8.5 1.5h-6a1 1 0 0 0-1 1v6" />
        <path className={styles.check} d="M2 6.4 4.6 9 10 3" pathLength={1} />
      </svg>
      <span className={styles.labels}>
        <span className={styles.idle}>{label}</span>
        <span className={styles.done} aria-hidden>
          {copiedLabel}
        </span>
      </span>
      <span className="visually-hidden" role="status">
        {copied ? `${copiedLabel}: ${label.toLowerCase()}` : ""}
      </span>
    </button>
  );
}
