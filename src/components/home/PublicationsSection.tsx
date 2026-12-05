"use client";

import Link from "next/link";
import { useState } from "react";
import { manuscripts, presentations, publications } from "@/content/publications";
import type { Manuscript, Publication } from "@/content/types";
import { doiUrl, formatDate, toBibtex } from "@/lib/format";
import { ArrowUpRight, CheckIcon, CopyIcon } from "../Icons";
import { Rich } from "../Rich";
import styles from "./PublicationsSection.module.css";

type Row = { kind: "pub"; item: Publication } | { kind: "ms"; item: Manuscript };

const rows: Row[] = [
  ...publications.map((item) => ({ kind: "pub" as const, item })),
  ...manuscripts.map((item) => ({ kind: "ms" as const, item })),
];

const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "published", label: "Peer-reviewed", test: (r: Row) => r.kind === "pub" },
  { id: "progress", label: "In progress", test: (r: Row) => r.kind === "ms" },
  { id: "first", label: "First author", test: (r: Row) => r.item.role === "First author" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function CopyBib({ pub }: { pub: Publication }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={styles.action}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(toBibtex(pub));
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        } catch {}
      }}
    >
      {done ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{done ? "Copied" : "BibTeX"}</span>
    </button>
  );
}

function Authors({ pub }: { pub: Publication }) {
  return (
    <p className={styles.authors}>
      {pub.authors.map((a, i) => (
        <span key={a.name}>
          {a.self ? <strong>{a.name}</strong> : a.name}
          {i < pub.authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

export function PublicationsSection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const test = filters.find((f) => f.id === filter)!.test;
  const shown = rows.filter(test);

  return (
    <section id="publications" className="section container" aria-labelledby="pub-title">
      <header className="section-head">
        <p className="section-label">Publications</p>
        <h2 id="pub-title" className="section-title">
          {publications.length} peer-reviewed papers, {manuscripts.length} more in progress
        </h2>
      </header>

      <div className={styles.toolbar} role="group" aria-label="Filter publications">
        {filters.map((f) => {
          const count = rows.filter(f.test).length;
          return (
            <button
              key={f.id}
              type="button"
              className={styles.chip}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span className={styles.count}>{count}</span>
            </button>
          );
        })}
      </div>

      <ol className={`card ${styles.list}`}>
        {shown.map((r) => (
          <li key={r.item.id} className={styles.row}>
            <div className={styles.when}>
              {r.kind === "pub" ? <span className="tabular">{r.item.year}</span> : <span>{r.item.status ?? "In progress"}</span>}
            </div>
            <div className={styles.main}>
              <h3 className={styles.title}>
                {r.kind === "pub" ? (
                  <a href={doiUrl(r.item.doi)}>
                    <Rich>{r.item.title}</Rich>
                  </a>
                ) : (
                  <Rich>{r.item.title}</Rich>
                )}
              </h3>
              {r.kind === "pub" ? (
                <>
                  <Authors pub={r.item} />
                  <p className={styles.venue}>
                    <em>{r.item.venue}</em>
                    {r.item.locator ? `, ${r.item.locator}` : ""}
                    {r.item.conference ? `. ${r.item.conference}` : ""}
                  </p>
                </>
              ) : (
                r.item.summary && (
                  <p className={styles.venue}>
                    <Rich>{r.item.summary}</Rich>
                  </p>
                )
              )}
              <div className={styles.footer}>
                <span className="pill" data-tone={r.item.role === "First author" ? "accent" : undefined}>
                  {r.item.role}
                </span>
                {r.kind === "pub" ? (
                  <span className="pill" data-tone="ok">
                    Published{r.item.openAccess ? ", open access" : ""}
                  </span>
                ) : (
                  r.item.status && (
                    <span className="pill" data-tone="warn">
                      {r.item.status}
                    </span>
                  )
                )}
                <span className={styles.actions}>
                  {r.kind === "pub" && (
                    <>
                      <a className={styles.action} href={doiUrl(r.item.doi)}>
                        DOI <ArrowUpRight />
                      </a>
                      <CopyBib pub={r.item} />
                    </>
                  )}
                  {r.item.research && (
                    <Link className={styles.action} href={`/research/${r.item.research}`}>
                      Research page
                    </Link>
                  )}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.talks}>
        <h3 className={styles.talksTitle}>Conference presentations</h3>
        {presentations.map((p) => (
          <p key={p.id} className={styles.talk}>
            <span className="tabular muted">{formatDate(p.date)}</span>
            <span>
              <strong>{p.event}</strong>, {p.place}. <Rich>{p.topic}</Rich>.
            </span>
          </p>
        ))}
      </div>
    </section>
  );
}
