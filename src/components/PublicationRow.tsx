import Link from "next/link";
import type { Manuscript, Publication } from "@/content/types";
import { doiUrl, toBibtex } from "@/lib/format";
import { CopyButton } from "./CopyButton";
import { Rich } from "./Rich";
import styles from "./PublicationRow.module.css";

export type PublicationItem =
  | { kind: "publication"; data: Publication }
  | { kind: "manuscript"; data: Manuscript };

/**
 * One entry in a list of papers, set like a reference list on the margin grid.
 *
 *   <PublicationRow item={{ kind: "publication", data: pub }} />
 *   <PublicationRow item={{ kind: "manuscript", data: ms }} showResearchLink={false} headingLevel={3} />
 *
 * - Renders `<article id="pub-<id>">` that lays itself out on `.grid`, so place it
 *   directly in a `.page` column (not inside `.g-main`).
 * - Separators are the caller's job: wrap rows in `.rows` (or an `<ol>` styled the
 *   same way) for hairlines between them. The row has its own vertical padding.
 * - Landing on `#pub-<id>` washes the row briefly in the accent (reduced motion: none).
 * - Publications: margin shows year, kind and open access; the title links to the
 *   DOI; actions are the DOI, Copy BibTeX and an optional research note link.
 * - Manuscripts: margin shows the status only when content sets it; never guessed.
 * - `headingLevel` sets the title element (default h3; the home page uses h4 under
 *   its group headings). The visual style does not change.
 * - Server-safe: no hooks; `CopyButton` is the only client island.
 */
export function PublicationRow({
  item,
  showResearchLink = true,
  headingLevel = 3,
  compact = false,
}: {
  item: PublicationItem;
  showResearchLink?: boolean;
  headingLevel?: 3 | 4;
  compact?: boolean;
}) {
  const { data } = item;
  const titleId = `pub-${data.id}-title`;
  const H = headingLevel === 4 ? "h4" : "h3";
  const displayTitle = compact ? data.shortTitle ?? data.title : data.title;
  const research = showResearchLink ? data.research : undefined;

  return (
    <article id={`pub-${data.id}`} className={`grid target-flash ${styles.row}`} data-compact={compact || undefined} aria-labelledby={titleId}>
      <div className={`g-margin ${styles.margin}`}>
        {item.kind === "publication" ? (
          <>
            <span className={`meta ${styles.year}`}>{item.data.year}</span>
            <span className={compact ? styles.contribution : "label"}>
              {compact ? item.data.role : item.data.kind === "journal" ? "Journal" : "Proceedings"}
            </span>
            {!compact && item.data.openAccess && <span className="label">Open access</span>}
          </>
        ) : (
          <span className={`label ${styles.status}`}>{item.data.status ?? "In progress"}</span>
        )}
      </div>

      <div className={`g-main ${styles.main}`}>
        <H id={titleId} className={`h3 ${styles.title}`} aria-label={compact ? data.title : undefined}>
          {item.kind === "publication" ? (
            <a className={styles.titleLink} href={doiUrl(item.data.doi)}>
              <Rich>{displayTitle}</Rich>
            </a>
          ) : (
            <Rich>{displayTitle}</Rich>
          )}
        </H>

        {item.kind === "publication" ? (
          <div className={`small ${styles.cite}`}>
            {!compact && (
              <p className={styles.authors}>
                {item.data.authors.map((a, i) => (
                  <span key={a.name}>
                    {a.self ? <span className={styles.self}>{a.name}</span> : a.name}
                    {i < item.data.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            )}
            <p className={styles.venue}>
              <i>{item.data.venue}</i>
              {item.data.locator && <> {item.data.locator}</>}
              {item.data.conference && <span className={styles.conf}>. {item.data.conference}</span>}
            </p>
          </div>
        ) : (
          <p className={`small ${styles.role}`}>{item.data.role}</p>
        )}

        {!compact && data.summary && (
          <p className={`small ${styles.summary}`}>
            <Rich>{data.summary}</Rich>
          </p>
        )}

        {(compact ? research : item.kind === "publication" || research) && (
          <div className={styles.actions}>
            {!compact && item.kind === "publication" && (
              <>
                <a className={`action ${styles.doi}`} href={doiUrl(item.data.doi)}>
                  DOI <span className={styles.doiValue}>{item.data.doi}</span>
                </a>
                <CopyButton text={toBibtex(item.data)} label="Copy BibTeX" describedBy={titleId} />
              </>
            )}
            {research && (
              <Link className={`action ${styles.note}`} href={`/research/${research}`} aria-describedby={titleId}>
                Research note <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
