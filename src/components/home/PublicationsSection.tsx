"use client";

import { useEffect, useSyncExternalStore } from "react";
import { manuscripts, presentations, publications } from "@/content/publications";
import { formatDate, isoDate } from "@/lib/format";
import { PublicationRow, type PublicationItem } from "../PublicationRow";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import { Segment } from "../ui/Segment";
import styles from "./PublicationsSection.module.css";

/* ------------------------------------------------------------------
   Filter state lives in the URL (?pubs=first-author), read through
   useSyncExternalStore so the server renders "all" and the client
   picks up a shared link without a scroll jump or a hydration mismatch.
   ------------------------------------------------------------------ */
const FILTERS = [
  { id: "all", label: "All", test: () => true },
  { id: "peer-reviewed", label: "Peer-reviewed", test: (i: PublicationItem) => i.kind === "publication" },
  { id: "in-progress", label: "Under review / in progress", test: (i: PublicationItem) => i.kind === "manuscript" },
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
    label: "Under review and in progress",
    items: manuscripts.map((data) => ({ kind: "manuscript" as const, data })),
  },
];

const allItems = groups.flatMap((g) => g.items);
const total = allItems.length;

export function PublicationsSection() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => "all" as const);
  const test = FILTERS.find((f) => f.id === filter)!.test;
  const shown = groups.reduce((n, g) => n + g.items.filter(test).length, 0);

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

  return (
    <section id="publications" className="page section" aria-labelledby="publications-title">
      <SectionHead num="2" id="publications-title" title="Publications" />

      <div className={styles.controls}>
        <Segment
          label="Filter publications"
          items={FILTERS.map((f) => ({ value: f.id, label: f.label }))}
          value={filter}
          onChange={(v) => isFilter(v) && writeFilter(v)}
        />
        <p id="pubs-count" className={styles.count} role="status">
          {shown} of {total}
          <span className="visually-hidden"> papers and manuscripts shown</span>
        </p>
      </div>

      {groups.map((g) => {
        const count = g.items.filter(test).length;
        return (
          <section key={g.id} className={styles.group} aria-labelledby={`pubs-${g.id}`} hidden={count === 0}>
            <h3 id={`pubs-${g.id}`} className={styles.groupHead}>
              {g.label} <span className={styles.groupCount}>{count}</span>
            </h3>
            {g.id === "peer-reviewed" ? (
              <ol className={styles.papers}>
                {g.items.map((item, i) => (
                  <li key={item.data.id} hidden={!test(item)} data-lead={i === 0 || undefined}>
                    <PublicationRow item={item} headingLevel={4} feature={i === 0} />
                  </li>
                ))}
              </ol>
            ) : (
              <ol className={styles.manuscripts}>
                {g.items.map((item) => (
                  <li key={item.data.id} hidden={!test(item)}>
                    <PublicationRow item={item} headingLevel={4} />
                  </li>
                ))}
              </ol>
            )}
          </section>
        );
      })}

      {presentations.length > 0 && (
        <section className={styles.group} aria-labelledby="pubs-presentations">
          <h3 id="pubs-presentations" className={styles.groupHead}>
            Presentations <span className={styles.groupCount}>{presentations.length}</span>
          </h3>
          <ol className={styles.talks}>
            {presentations.map((p) => (
              <li key={p.id} id={`talk-${p.id}`} className={styles.talk}>
                <p className={styles.talkMeta}>
                  <time dateTime={isoDate(p.date)}>{formatDate(p.date)}</time>
                  <span>{p.place}</span>
                </p>
                <div>
                  <p className={styles.event}>{p.event}</p>
                  <p className={styles.topic}>
                    <Rich>{p.topic}</Rich>
                    {p.detail && <span>. {p.detail}</span>}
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
