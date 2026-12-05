import { education, profile } from "@/content/profile";
import { formatRange, isoDate } from "@/lib/format";
import { SectionHead } from "../SectionHead";
import styles from "./Education.module.css";

/**
 * 5 Education: ledger rows with the years and place in the margin and the
 * result set flush right in lining figures, like the figures column of an account.
 */
export function Education() {
  const { test, result, detail } = profile.english;
  return (
    <section id="education" className="page section" aria-labelledby="education-title">
      <SectionHead num="5" id="education-title" title="Education" />

      <ol className="rows">
        {education.map((e) => (
          <li key={e.institution} className={`grid ${styles.row}`}>
            <p className={`g-margin ${styles.margin}`}>
              <span className="meta">
                <time dateTime={isoDate(e.period.start)}>{formatRange(e.period)}</time>
              </span>
              <span className="label">{e.place}</span>
            </p>
            <div className={`g-main ${styles.main}`}>
              <div className={styles.head}>
                <h3 className="h3">{e.institution}</h3>
                <p className={`lining ${styles.result}`}>{e.result}</p>
              </div>
              <p className={styles.qualification}>{e.qualification}</p>
              {e.detail && <p className="small ink-2">{e.detail}</p>}
            </div>
          </li>
        ))}
        <li className={`grid ${styles.row}`}>
          <p className={`g-margin ${styles.margin}`}>
            <span className="label">English</span>
          </p>
          <div className={`g-main ${styles.main}`}>
            <div className={styles.head}>
              <h3 className="h3">{test}</h3>
              <p className={`lining ${styles.result}`}>
                {detail} {result}
              </p>
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}
