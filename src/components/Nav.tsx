"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { toggleAsk, useAskOpen } from "@/lib/askStore";
import { Icon, Mark, type IconName } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Nav.module.css";

export const navItems: { id: string; label: string; icon: IconName }[] = [
  { id: "experience", label: "Experience", icon: "experience" },
  { id: "honours", label: "Achievements", icon: "award" },
  { id: "work", label: "Work", icon: "work" },
  { id: "publications", label: "Publications", icon: "papers" },
  { id: "about", label: "About", icon: "about" },
  { id: "credentials", label: "Credentials", icon: "vault" },
];

const surname = profile.name.split(" ").at(-1);
export const runningName = `${profile.shortName} ${surname}`;

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const askOpen = useAskOpen();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Slide away when reading down, return on the first upward scroll.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: the section whose top has most recently passed the upper third.
  useEffect(() => {
    if (!onHome) return;
    const sections = navItems.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      const line = window.innerHeight * 0.33;
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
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

  // The pill rests under the current section and glides to whatever is hovered or focused.
  const place = useCallback(() => {
    const ul = list.current;
    const el = pill.current;
    if (!ul || !el) return;
    const id = hover ?? active;
    const target = id ? ul.querySelector<HTMLElement>(`[data-id="${id}"]`) : null;
    if (!target) {
      el.style.opacity = "0";
      return;
    }
    el.style.opacity = "1";
    el.style.width = `${target.offsetWidth}px`;
    el.style.transform = `translateX(${target.offsetLeft}px)`;
  }, [hover, active]);
  useLayoutEffect(place, [place, onHome]);
  useEffect(() => {
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  return (
    <header className={styles.bar} data-scrolled={scrolled || undefined} data-hidden={(hidden && !askOpen) || undefined}>
      <nav className={`page ${styles.inner}`} aria-label="Primary">
        <Link href="/" className={styles.mark} aria-label={`${runningName}, home`}>
          <Mark />
        </Link>
        <span className={styles.divider} aria-hidden />
        {onHome ? (
          <div ref={list} className={styles.itemsWrap} onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}>
          <span ref={pill} className={styles.pill} aria-hidden />
          <ul className={styles.items}>
            {navItems.map((i) => (
              <li key={i.id} data-id={i.id} onMouseEnter={() => setHover(i.id)} onFocus={() => setHover(i.id)}>
                <Link
                  href={`/#${i.id}`}
                  className={styles.link}
                  aria-current={active === i.id ? "true" : undefined}
                  aria-label={i.label}
                >
                  <Icon name={i.icon} />
                  <span className={styles.text}>{i.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          </div>
        ) : (
          <Link href="/#work" className={styles.link}>
            <Icon name="back" />
            <span>Back</span>
          </Link>
        )}
        <div className={styles.end}>
          <button
            type="button"
            className={styles.ask}
            onClick={toggleAsk}
            aria-label={askOpen ? "Close assistant" : "Ask AI (Ctrl K)"}
            aria-expanded={askOpen}
          >
            <Icon name={askOpen ? "close" : "sparkle"} />
            <span className={styles.text}>{askOpen ? "Close" : "Ask AI"}</span>
          </button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
