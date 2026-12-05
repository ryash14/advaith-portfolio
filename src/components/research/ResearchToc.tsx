"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ResearchToc.module.css";

export type TocItem = { id: string; num: number; label: string };

/** Where a section counts as "being read": a third of the way down the viewport. */
const READING_LINE = 0.33;

/**
 * "On this page" for wide screens: sticky in the margin column. A 1px rail
 * fills as the reader moves through each section (piecewise, so the fill is
 * always level with the current entry), and the accent square used in the
 * main nav sits on the rail beside the active section.
 */
export function TocRail({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(-1);
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    const mark = markRef.current;
    if (!list || !fill || !mark) return;
    const sections = items.map((i) => document.getElementById(i.id));
    if (sections.some((s) => !s)) return;
    const rows = Array.from(list.children) as HTMLElement[];
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * READING_LINE;
      const tops = sections.map((s) => s!.getBoundingClientRect().top);
      let i = -1;
      tops.forEach((top, k) => {
        if (top <= line) i = k;
      });
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd) i = items.length - 1;

      let y = 0;
      if (i >= 0) {
        const end = i + 1 < tops.length ? tops[i + 1] : sections[i]!.getBoundingClientRect().bottom;
        const frac = atEnd ? 1 : Math.min(1, Math.max(0, (line - tops[i]) / Math.max(1, end - tops[i])));
        const row = rows[i];
        y = row.offsetTop + frac * row.offsetHeight;
        mark.style.transform = `translateY(${row.offsetTop + row.offsetHeight / 2}px)`;
      }
      fill.style.transform = `scaleY(${y / Math.max(1, list.offsetHeight)})`;
      setActive(i);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav className={styles.rail} aria-labelledby="toc-title">
      <p id="toc-title" className={`label ${styles.title}`}>
        On this page
      </p>
      <div className={styles.track}>
        <span className={styles.line} aria-hidden />
        <span ref={fillRef} className={styles.fill} aria-hidden />
        <span ref={markRef} className={styles.mark} data-on={active >= 0 || undefined} aria-hidden />
        <ol ref={listRef} className={styles.list}>
          {items.map((item, k) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className={styles.link} aria-current={k === active ? "location" : undefined}>
                <span className={styles.num}>{item.num}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/** Phones: the same index folded into a native disclosure; choosing an entry closes it. */
export function TocDetails({ items }: { items: TocItem[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <nav className={styles.compact} aria-label="On this page">
      <details ref={ref} className={styles.details}>
        <summary className={styles.summary}>
          <span className="label">On this page</span>
          <span className={styles.count}>
            {items.length} sections
            <svg className={styles.chevron} width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              <path d="M2 3.75 5 6.75 8 3.75" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </span>
        </summary>
        <ol className={styles.compactList}>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => {
                  if (ref.current) ref.current.open = false;
                }}
              >
                <span className={styles.num}>{item.num}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
