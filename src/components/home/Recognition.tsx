import { honours } from "@/content/honours";
import { formatDate, isoDate } from "@/lib/format";
import { Rich } from "../Rich";
import styles from "./Recognition.module.css";

export function Recognition() {
  return (
    <section id="recognition" className="section container" aria-labelledby="rec-title">
      <header className="section-head">
        <p className="section-label">Recognition</p>
        <h2 id="rec-title" className="section-title">
          Selected honours, awards and competitions
        </h2>
      </header>
      <ul className={styles.grid}>
        {honours.map((h) => (
          <li key={h.id} className={`card ${styles.tile}`} data-featured={h.featured ?? false}>
            <div className={styles.top}>
              {h.stat ? (
                <p className={styles.stat}>
                  <span className={styles.value}>{h.stat.value}</span>
                  <span className={styles.statLabel}>{h.stat.label}</span>
                </p>
              ) : (
                <h3 className={styles.lead}>{h.title}</h3>
              )}
              {h.date && (
                <time className={`${styles.date} tabular`} dateTime={isoDate(h.date)}>
                  {formatDate(h.date)}
                </time>
              )}
            </div>
            <div className={styles.text}>
              {h.stat && <h3 className={styles.title}>{h.title}</h3>}
              <p className={styles.detail}>
                <Rich>{h.detail}</Rich>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
