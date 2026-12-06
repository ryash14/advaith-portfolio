"use client";

import { useEffect, useRef, useState } from "react";
import { links, profile } from "@/content/profile";
import { Icon } from "./Icon";
import styles from "./ContactDock.module.css";

const rows = [
  { id: "email", label: "Email", value: profile.email, href: links.email.href, copy: true },
  { id: "linkedin", label: "LinkedIn", value: "advaithsidd", href: links.linkedin.href },
  { id: "github", label: "GitHub", value: "advaithsiddhartha", href: links.github.href },
  { id: "scholar", label: "Semantic Scholar", value: "Publications", href: links.semanticScholar.href },
  { id: "cv", label: "Curriculum vitae", value: "PDF", href: links.cv.href, file: true },
];

/** A floating Contact button on every page; it opens a small panel of ways to reach me. */
export function ContactDock() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("contact:open", onOpen);
    return () => window.removeEventListener("contact:open", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div ref={wrap} className={styles.dock} data-open={open || undefined}>
      <div className={styles.panel} role="dialog" aria-label="Get in touch" aria-hidden={!open} inert={!open}>
        <p className={styles.head}>
          <Icon name="send" size={14} /> Get in touch
        </p>
        <ul className={styles.rows}>
          {rows.map((r) =>
            r.copy ? (
              <li key={r.id}>
                <button type="button" className={styles.row} onClick={copy}>
                  <span className={styles.text}>
                    <span className={styles.label}>{r.label}</span>
                    <span className={styles.value}>{r.value}</span>
                  </span>
                  <span className={styles.icon} data-done={copied || undefined}>
                    <Icon name={copied ? "check" : "copy"} />
                  </span>
                  <span className="visually-hidden" role="status">
                    {copied ? "Email address copied" : ""}
                  </span>
                </button>
              </li>
            ) : (
              <li key={r.id}>
                <a className={styles.row} href={r.href} {...(r.file ? {} : { target: "_blank", rel: "noopener" })}>
                  <span className={styles.text}>
                    <span className={styles.label}>{r.label}</span>
                    <span className={styles.value}>{r.value}</span>
                  </span>
                  <span className={styles.icon}>
                    <Icon name={r.file ? "file" : "external"} />
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>
      </div>

      <button
        type="button"
        className={`${styles.button}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <Icon name={open ? "close" : "send"} /> {open ? "Close" : "Contact"}
      </button>
    </div>
  );
}
