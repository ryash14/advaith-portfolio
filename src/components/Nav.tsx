"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links, profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Nav.module.css";

export const navItems = [
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const surname = profile.name.split(" ").at(-1);
export const runningName = `${profile.shortName} ${surname}`;

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroGone, setHeroGone] = useState(false);
  const [open, setOpen] = useState(false);

  // Hairline under the bar once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page the name only appears once the large name has scrolled away.
  useEffect(() => {
    if (!onHome) return;
    const h1 = document.getElementById("hero-name");
    if (!h1) return;
    const io = new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0), {
      rootMargin: "-56px 0px 0px 0px",
    });
    io.observe(h1);
    return () => io.disconnect();
  }, [onHome]);

  // Scroll-spy: the section whose top has most recently passed the upper third.
  useEffect(() => {
    if (!onHome) return;
    const sections = navItems.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      const line = window.innerHeight * 0.33;
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      // At the very bottom, the last section is current even if short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.at(-1)?.id ?? current;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = onHome ? active : pathname.startsWith("/research") ? "research" : null;
  const showName = !onHome || heroGone || open;

  return (
    <header className={styles.bar} data-scrolled={scrolled || open || undefined}>
      <nav className={`page ${styles.inner}`} aria-label="Main">
        <Link href="/" className={styles.name} data-show={showName || undefined} aria-hidden={!showName || undefined} tabIndex={showName ? undefined : -1}>
          {runningName}
        </Link>

        <ul className={styles.links}>
          {navItems.map((i) => (
            <li key={i.id}>
              <Link href={`/#${i.id}`} className={styles.link} aria-current={current === i.id ? "true" : undefined}>
                {i.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={links.cv.href} className={`${styles.link} ext`}>
              CV
            </a>
          </li>
        </ul>

        <div className={styles.end}>
          <ThemeToggle />
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="menu-sheet"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <div id="menu-sheet" className={styles.sheet} hidden={!open}>
        <ul className="page">
          {navItems.map((i, n) => (
            <li key={i.id}>
              <Link href={`/#${i.id}`} onClick={() => setOpen(false)}>
                <span className="section-num">{n + 1}</span>
                {i.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={links.cv.href} className="ext" onClick={() => setOpen(false)}>
              <span className="section-num">↓</span>
              Curriculum vitae
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
