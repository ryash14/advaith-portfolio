import Link from "next/link";
import type { Manuscript, Publication } from "@/content/types";
import { doiUrl, toBibtex } from "@/lib/format";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";
import { research as researchNotes } from "@/content/research";
import { Rich } from "./Rich";
import { Co2Visual } from "./visuals/Co2Visual";
import { MaritimeVisual } from "./visuals/MaritimeVisual";
import { No2Visual } from "./visuals/No2Visual";
import styles from "./PublicationRow.module.css";

const visuals = { co2: Co2Visual, no2: No2Visual, maritime: MaritimeVisual };

export type PublicationItem =
  | { kind: "publication"; data: Publication }
  | { kind: "manuscript"; data: Manuscript };

/**
 * One paper or manuscript as a card.
 *
 * - Publications: year, badges, DOI-linked title, a position meter (one dot per
 *   author, the applicant's filled), authors as on the DOI record, venue, a
 *   one-line summary and Paper / Preprint / Code / BibTeX actions.
 * - Manuscripts: set visibly apart (dashed edge, "Not yet published"), no DOI.
 * - `feature` makes the card larger for the lead paper.
 * - Renders `<article id="pub-<id>">`; landing on the hash flashes it.
 */
export function PublicationRow({
  item,
  headingLevel = 3,
  feature = false,
}: {
  item: PublicationItem;
  headingLevel?: 3 | 4;
  feature?: boolean;
}) {
  const { data } = item;
  const titleId = `pub-${data.id}-title`;
  const H = headingLevel === 4 ? "h4" : "h3";
  const research = data.research;

  if (item.kind === "manuscript") {
    const m = item.data;
    return (
      <article id={`pub-${m.id}`} className={`target-flash ${styles.card} ${styles.manuscript}`} aria-labelledby={titleId}>
        <div className={styles.top}>
          <span className="badge" data-tone={m.status === "Approved" ? "ok" : "warn"}>
            {m.status ?? "In progress"}
          </span>
          <span className="badge">{m.form ? "ATBD" : "Not yet published"}</span>
          <span className={styles.role}>{m.role}</span>
        </div>
        <H id={titleId} className={styles.title}>
          <Rich>{m.shortTitle ?? m.title}</Rich>
        </H>
        {m.summary && (
          <p className={styles.summary}>
            <Rich>{m.summary}</Rich>
          </p>
        )}
        {research && (
          <div className={styles.actions}>
            <Link className={styles.btn} href={`/research/${research}`} aria-describedby={titleId}>
              Research note <Icon name="external" size={12} />
            </Link>
          </div>
        )}
      </article>
    );
  }

  const p = item.data;
  const note = p.research ? researchNotes.find((r) => r.slug === p.research) : undefined;
  const Visual = feature && note ? visuals[note.visual] : undefined;
  const pos = p.authors.findIndex((a) => a.self) + 1;
  return (
    <article id={`pub-${p.id}`} className={`target-flash ${styles.card}`} data-feature={feature || undefined} data-split={Visual ? "" : undefined} aria-labelledby={titleId}>
      <div className={styles.copy}>
      <div className={styles.top}>
        <span className={styles.year}>{p.year}</span>
        <span className="badge" data-tone="ok">
          Published
        </span>
        <span className="badge">{p.kind === "journal" ? "Journal" : "Proceedings"}</span>
        {p.openAccess && <span className="badge">Open access</span>}
      </div>

      <H id={titleId} className={styles.title}>
        <a className={styles.titleLink} href={doiUrl(p.doi)}>
          <Rich>{p.title}</Rich>
        </a>
      </H>

      <div className={styles.byline}>
        <p className={styles.position} aria-label={`${p.role}: author ${pos} of ${p.authors.length}`}>
          <span className={styles.dots} aria-hidden>
            {p.authors.map((a, i) => (
              <i key={i} data-self={a.self || undefined} />
            ))}
          </span>
          {p.role}
        </p>
        <p className={styles.authors}>
          {p.authors.map((a, i) => (
            <span key={a.name}>
              {a.self ? <b>{a.name}</b> : a.name}
              {i < p.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
        <p className={styles.venue}>
          <i>{p.venue}</i>
          {p.locator && <> {p.locator}</>}
          {p.conference && <span className={styles.conf}>. {p.conference}</span>}
        </p>
      </div>

      <p className={styles.summary}>
        <Rich>{p.summary}</Rich>
      </p>

      {(p.abstract || note) && (
        <details className={styles.details}>
          <summary>{p.abstract ? "Abstract" : "What I did"}</summary>
          {p.abstract ? (
            <p>{p.abstract}</p>
          ) : (
            <ul>
              {note!.contributions.map((c) => (
                <li key={c}>
                  <Rich>{c}</Rich>
                </li>
              ))}
            </ul>
          )}
        </details>
      )}

      <div className={styles.actions}>
        <a className={`${styles.btn} ${styles.primary}`} href={doiUrl(p.doi)} aria-describedby={titleId}>
          Read paper <Icon name="external" size={12} />
        </a>
        {p.preprint && (
          <a className={styles.btn} href={p.preprint} aria-describedby={titleId}>
            Preprint
          </a>
        )}
        {p.code && (
          <a className={styles.btn} href={p.code} aria-describedby={titleId}>
            Code
          </a>
        )}
        <CopyButton text={toBibtex(p)} label="BibTeX" copiedLabel="Copied" className={styles.btn} describedBy={titleId} />
        <CopyButton text={doiUrl(p.doi)} label="Copy DOI" copiedLabel="Copied" className={styles.btn} describedBy={titleId} />
        {research && (
          <Link className={styles.btn} href={`/research/${research}`} aria-describedby={titleId}>
            Research note →
          </Link>
        )}
      </div>
      </div>
      {Visual && (
        <Link href={`/research/${p.research}`} className={styles.plate} aria-label={`Research note: ${note!.short}`}>
          <span className={styles.plateBody}>
            <Visual />
          </span>
          <span className={styles.plateCap}>
            <span>Schematic, not data</span>
            <span>
              {note!.short} <Icon name="external" size={12} />
            </span>
          </span>
        </Link>
      )}
    </article>
  );
}
