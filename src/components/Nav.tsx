"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { links } from "@/content/profile";
import { CloseIcon, DocIcon, GitHubIcon, LinkedInIcon, MenuIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Nav.module.css";

const items = [
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Track which section is in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        const best = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
        setActive(best && best[1] > 0 ? best[0] : null);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [onHome]);

  const current = onHome ? active : pathname.startsWith("/research") ? "research" : null;

  // Position the sliding indicator under the active link.
  useIsoLayoutEffect(() => {
    const el = current ? listRef.current?.querySelector<HTMLElement>(`[data-id="${current}"]`) : null;
    setIndicator(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  }, [current]);

  // Close the mobile sheet on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.wrap}>
      <nav className={styles.nav} aria-label="Main">
        <button
          type="button"
          className={`icon-btn ${styles.menuBtn}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="visually-hidden">Menu</span>
        </button>

        <div ref={listRef} className={styles.links}>
          {indicator && (
            <span aria-hidden className={styles.indicator} style={{ transform: `translateX(${indicator.x}px)`, width: indicator.w }} />
          )}
          <ul className={styles.list}>
          {items.map((i) => (
            <li key={i.id}>
              <Link
                href={`/#${i.id}`}
                data-id={i.id}
                className={styles.link}
                aria-current={current === i.id ? "true" : undefined}
              >
                {i.label}
              </Link>
            </li>
          ))}
          </ul>
        </div>

        <div className={styles.actions}>
          <a className="icon-btn" href={links.cv.href} aria-label="CV (PDF)" title="CV (PDF)">
            <DocIcon />
          </a>
          <a className={`icon-btn ${styles.hideSm}`} href={links.linkedin.href} aria-label="LinkedIn" title="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className={`icon-btn ${styles.hideSm}`} href={links.github.href} aria-label="GitHub" title="GitHub">
            <GitHubIcon />
          </a>
          <ThemeToggle />
        </div>
      </nav>

      <div id="mobile-menu" className={styles.sheet} data-open={open} hidden={!open}>
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <Link href={`/#${i.id}`} onClick={() => setOpen(false)}>
                {i.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/cv" onClick={() => setOpen(false)}>
              Curriculum vitae
            </Link>
          </li>
        </ul>
        <div className={styles.sheetLinks}>
          <a href={links.linkedin.href}>LinkedIn</a>
          <a href={links.github.href}>GitHub</a>
          <a href={links.email.href}>Email</a>
        </div>
      </div>
    </header>
  );
}
