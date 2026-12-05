"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { manuscripts, presentations, publications } from "@/content/publications";
import { formatDate, isoDate } from "@/lib/format";
import { PublicationRow, type PublicationItem } from "../PublicationRow";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import styles from "./PublicationsSection.module.css";

/* ------------------------------------------------------------------
   Filter state lives in the URL (?pubs=first-author), read through
   useSyncExternalStore so the server renders "all" and the client
   picks up a shared link without a scroll jump or a hydration mismatch.
   ------------------------------------------------------------------ */
const FILTERS = [
  { id: "all", label: "All", test: () => true },
  { id: "peer-reviewed", label: "Peer-reviewed", test: (i: PublicationItem) => i.kind === "publication" },
  { id: "in-progress", label: "In progress", test: (i: PublicationItem) => i.kind === "manuscript" },
  { id: "first-author", label: "First author", test: (i: PublicationItem) => i.data.role === "First author" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const PARAM = "pubs";
const CHANGE = "pubs-filter-change";

const isFilter = (v: string | null): v is FilterId => FILTERS.some((f) => f.id === v);

function readFilter(): FilterId {
  const v = new URLSearchParams(window.location.search).get(PARAM);
  return isFilter(v) ? v : "all";
}

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

function writeFilter(id: FilterId) {
  const url = new URL(window.location.href);
  if (id === "all") url.searchParams.delete(PARAM);
  else url.searchParams.set(PARAM, id);
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE));
}

/* ------------------------------------------------------------------ */

const groups: { id: string; label: string; items: PublicationItem[] }[] = [
  {
    id: "peer-reviewed",
    label: "Peer-reviewed",
    items: publications.map((data) => ({ kind: "publication" as const, data })),
  },
  {
    id: "manuscripts",
    label: "Manuscripts",
    items: manuscripts.map((data) => ({ kind: "manuscript" as const, data })),
  },
];

const allItems = groups.flatMap((g) => g.items);
const total = allItems.length;

export function PublicationsSection() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => "all" as const);
  const test = FILTERS.find((f) => f.id === filter)!.test;
  const shown = groups.reduce((n, g) => n + g.items.filter(test).length, 0);

  const tabs = useRef<HTMLDivElement>(null);

  // Slide the 1px accent rule under the active label. Measured, not guessed,
  // so it follows the real text width; transitions switch on after the first frame.
  useLayoutEffect(() => {
    const el = tabs.current;
    if (!el) return;
    const place = () => {
      const active = el.querySelector<HTMLElement>("[data-active]");
      if (!active) return;
      const a = active.getBoundingClientRect();
      el.style.setProperty("--x", `${a.left - el.getBoundingClientRect().left + el.scrollLeft}px`);
      el.style.setProperty("--w", `${a.width}`);
      if (!el.dataset.measured) {
        el.dataset.measured = "";
        requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.ready = "")));
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [filter]);

  // A deep link to a row the current filter hides: show everything, then land on it.
  useEffect(() => {
    const reveal = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const item = allItems.find((i) => `pub-${i.data.id}` === id);
      const active = FILTERS.find((f) => f.id === readFilter())!;
      if (!item || active.test(item)) return;
      writeFilter("all");
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  // Keep the active tab in view when the bar scrolls horizontally on phones.
  useEffect(() => {
    const el = tabs.current;
    const active = el?.querySelector<HTMLElement>("[data-active]");
    if (!el || !active || el.scrollWidth <= el.clientWidth) return;
    const left = active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  }, [filter]);

  return (
    <section id="publications" className="page section" aria-labelledby="publications-title">
      <SectionHead num="2" id="publications-title" title="Publications" />

      <div className={`grid ${styles.controls}`}>
        <p id="pubs-count" className={`g-margin meta ${styles.count}`} role="status">
          <span className={styles.shown}>{shown}</span> of {total}
          <span className="visually-hidden"> papers and manuscripts shown</span>
        </p>
        <div className={`g-main ${styles.scroller}`}>
          <div ref={tabs} className={styles.tabs} role="radiogroup" aria-label="Filter publications">
            {FILTERS.map((f) => (
              <label key={f.id} className={styles.tab} data-active={f.id === filter || undefined}>
                <input
                  type="radio"
                  name="pubs-filter"
                  value={f.id}
                  checked={f.id === filter}
                  onChange={() => writeFilter(f.id)}
                />
                {f.label}
              </label>
            ))}
            <span className={styles.indicator} aria-hidden />
          </div>
        </div>
      </div>

      {groups.map((g) => {
        const count = g.items.filter(test).length;
        return (
          <section key={g.id} className={styles.group} aria-labelledby={`pubs-${g.id}`} hidden={count === 0}>
            <h3 id={`pubs-${g.id}`} className={`grid ${styles.groupHead}`}>
              <span className={`g-margin ${styles.groupLabel}`}>
                <span className="label">{g.label}</span>
                <span className="meta">{count}</span>
              </span>
            </h3>
            <ol className={styles.list}>
              {g.items.map((item) => (
                <li key={item.data.id} hidden={!test(item)}>
                  <PublicationRow item={item} headingLevel={4} compact />
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      {presentations.length > 0 && (
        <section className={styles.group} aria-labelledby="pubs-presentations">
          <h3 id="pubs-presentations" className={`grid ${styles.groupHead}`}>
            <span className={`g-margin ${styles.groupLabel}`}>
              <span className="label">Presentations</span>
              <span className="meta">{presentations.length}</span>
            </span>
          </h3>
          <ol className={styles.list}>
            {presentations.map((p) => (
              <li key={p.id} id={`talk-${p.id}`} className={`grid ${styles.talk}`}>
                <p className={`g-margin ${styles.talkMeta}`}>
                  <time className="meta" dateTime={isoDate(p.date)}>
                    {formatDate(p.date)}
                  </time>
                  <span className="label">{p.place}</span>
                </p>
                <div className="g-main">
                  <p className={styles.event}>{p.event}</p>
                  <p className={`small ${styles.topic}`}>
                    <Rich>{p.topic}</Rich>
                    {p.detail && <span className="ink-3">. {p.detail}</span>}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </section>
  );
}
