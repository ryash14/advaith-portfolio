"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAskOpen } from "@/lib/askStore";
import { Icon } from "./Icon";
import { navItems } from "./Nav";
import styles from "./MobileDock.module.css";

/**
 * Phone navigation: a dock of icon buttons fixed to the bottom edge, in the manner of the
 * React Bits Dock (soft pill, the pressed or hovered item lifts, the current section is filled).
 * Hidden at 48rem and wider, where the top bar carries the same links.
 */
export function MobileDock() {
  const onHome = usePathname() === "/";
  const askOpen = useAskOpen();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome) return;
    const sections = navItems.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onHome]);

  if (!onHome || askOpen) return null;

  return (
    <nav className={styles.dock} aria-label="Sections">
      <ul className={styles.items}>
        {navItems.map((i) => (
          <li key={i.id}>
            <Link href={`/#${i.id}`} className={styles.item} aria-label={i.label} aria-current={active === i.id ? "true" : undefined}>
              <Icon name={i.icon} size={20} />
              <span className={styles.tip} aria-hidden>
                {i.label}
              </span>
            </Link>
          </li>
        ))}
        <li>
          <button type="button" className={styles.item} aria-label="Contact" onClick={() => window.dispatchEvent(new Event("contact:open"))}>
            <Icon name="send" size={20} />
            <span className={styles.tip} aria-hidden>
              Contact
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
