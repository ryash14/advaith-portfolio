import Link from "next/link";
import { research } from "@/content/research";
import { formatRange } from "@/lib/format";
import { ResearchFigure } from "../research/ResearchFigure";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import styles from "./ResearchSection.module.css";

/**
 * 1 Research: three entries set like selected work in a paper. The margin
 * carries the index and the facts (organisation, dates, role, status); the
 * main column the title, the outcome and the way in; the figure spans below.
 */
export function ResearchSection() {
  return (
    <section id="research" className="page section" aria-labelledby="research-title">
      <SectionHead
        num="1"
        id="research-title"
        title="Selected work"
      />

      <ol className={styles.list}>
        {research.map((r, i) => {
          const href = `/research/${r.slug}`;
          return (
            <li key={r.slug} id={`note-${r.slug}`} className={`grid ${styles.entry}`}>
              <p className={styles.index} aria-hidden>
                1.{i + 1}
              </p>

              <h3 id={`research-${r.slug}-title`} className={styles.title}>
                <Link href={href} className={styles.titleLink}>
                  <Rich>{r.title}</Rich>
                </Link>
              </h3>

              <ul className={styles.facts}>
                <li className={styles.org}>{r.org}</li>
                <li className={styles.date}>{formatRange(r.period)}</li>
              </ul>

              <div className={styles.body}>
                <p className={styles.outcome}>
                  <Rich>{r.homeOutcome ?? r.outcome}</Rich>
                </p>
                <p>
                  <Link href={href} className={styles.more} aria-describedby={`research-${r.slug}-title`}>
                    <span className={styles.moreText}>Read the research note</span>
                    <span className={styles.arrow} aria-hidden>
                      {"\u00a0→"}
                    </span>
                  </Link>
                </p>
              </div>

              {i === 0 && <ResearchFigure research={r} num={i + 1} className={styles.figure} />}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
