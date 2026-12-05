import { honours } from "@/content/honours";
import { groupByYear, statPhrase } from "@/lib/honours";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import styles from "./Honours.module.css";

/**
 * 4 Honours: a hairline list grouped by year, newest first, undated last.
 * The year sits once in the margin; the stat is said in prose, never as a numeral tile.
 * Featured honours carry a title; minor ones are set as run-in paragraphs.
 */
export function Honours() {
  return (
    <section id="honours" className="page section" aria-labelledby="honours-title">
      <SectionHead num="4" id="honours-title" title="Achievements" />

      <ol className={styles.years}>
        {groupByYear(honours).map(({ year, items }) => (
          <li key={year ?? "undated"} className={`grid ${styles.year}`} data-undated={year ? undefined : ""}>
            <p className={`g-margin meta ${styles.when}`}>
              {year ? <time dateTime={String(year)}>{year}</time> : <span className="visually-hidden">Undated</span>}
            </p>
            <ol className={`g-main ${styles.items}`}>
              {items.map((h) => {
                const stat = statPhrase(h);
                const said = (
                  <>
                    {stat && <span className={`lining ${styles.stat}`}>{stat}. </span>}
                    <Rich>{h.detail}</Rich>
                  </>
                );
                /* Featured honours get a title and a sentence; the rest are one
                   run-in paragraph each, so the list stays short and scannable. */
                return h.featured ? (
                  <li key={h.id} id={`honour-${h.id}`} className={styles.item}>
                    <h3 className="h3">
                      <Rich>{h.title}</Rich>
                    </h3>
                    <p className={`small ink-2 ${styles.detail}`}>{said}</p>
                  </li>
                ) : (
                  <li key={h.id} id={`honour-${h.id}`} className={`${styles.item} ${styles.minor}`}>
                    <p className={`small ink-2 ${styles.detail}`}>
                      <span className={styles.runin}>
                        <Rich>{h.title}</Rich>.
                      </span>{" "}
                      {said}
                    </p>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}
