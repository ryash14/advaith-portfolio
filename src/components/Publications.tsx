import Link from "next/link";
import type { Manuscript, Presentation, Publication } from "@/content/types";
import { doiUrl, formatDate, toBibtex } from "@/lib/format";
import { CopyButton } from "./CopyButton";
import { Rich } from "./Rich";
import { Entry } from "./Section";
import styles from "./Publications.module.css";

function Authors({ authors }: { authors: Publication["authors"] }) {
  return (
    <p className={styles.authors}>
      {authors.map((a, i) => (
        <span key={a.name}>
          {a.self ? <strong className={styles.self}>{a.name}</strong> : a.name}
          {i < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

export function PublicationEntry({ pub, showSummary = true }: { pub: Publication; showSummary?: boolean }) {
  return (
    <Entry
      id={pub.id}
      when={
        <>
          <span className={styles.year}>{pub.year}</span>
          <span className={styles.role}>{pub.role}</span>
        </>
      }
    >
      <article>
        <h3 className={styles.title}>
          <a href={doiUrl(pub.doi)} className={styles.titleLink}>
            <Rich>{pub.title}</Rich>
          </a>
        </h3>
        <Authors authors={pub.authors} />
        <p className={styles.venue}>
          <cite>{pub.venue}</cite>
          {pub.locator ? ` ${pub.locator}` : ""} ({pub.year})
          {pub.conference ? <span className={styles.conference}>. Proceedings of the {pub.conference}</span> : null}
        </p>
        {showSummary && (
          <p className={styles.summary}>
            <Rich>{pub.summary}</Rich>
          </p>
        )}
        <div className={styles.actions}>
          <a href={doiUrl(pub.doi)} translate="no">
            doi:{pub.doi}
          </a>
          {pub.openAccess && <span className={styles.badge}>Open access</span>}
          {pub.research && <Link href={`/research/${pub.research}`}>Research summary</Link>}
          <details className={styles.bib}>
            <summary>BibTeX</summary>
            <div className={styles.bibPanel}>
              <pre translate="no">{toBibtex(pub)}</pre>
              <CopyButton text={toBibtex(pub)} label="Copy BibTeX" className={styles.copy} />
            </div>
          </details>
        </div>
      </article>
    </Entry>
  );
}

export function ManuscriptEntry({ ms }: { ms: Manuscript }) {
  return (
    <Entry
      id={ms.id}
      when={
        <>
          <span className={styles.status}>{ms.status ?? "In progress"}</span>
          <span className={styles.role}>{ms.role}</span>
        </>
      }
    >
      <article>
        <h3 className={styles.title}>
          <Rich>{ms.title}</Rich>
        </h3>
        {ms.summary && (
          <p className={styles.summary}>
            <Rich>{ms.summary}</Rich>
          </p>
        )}
        {ms.research && (
          <div className={styles.actions}>
            <Link href={`/research/${ms.research}`}>Research summary</Link>
          </div>
        )}
      </article>
    </Entry>
  );
}

export function PresentationEntry({ p }: { p: Presentation }) {
  return (
    <Entry when={<time dateTime={p.date}>{formatDate(p.date)}</time>}>
      <p className={styles.title}>{p.event}</p>
      <p className={styles.summary}>
        <Rich>{`${p.topic}. ${p.place}.`}</Rich>
      </p>
    </Entry>
  );
}
