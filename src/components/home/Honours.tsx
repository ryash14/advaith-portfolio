import { honours } from "@/content/honours";
import { formatDate } from "@/lib/format";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import { ExpLink } from "./ExpLink";
import { Spot } from "../ui/Spot";
import styles from "./Honours.module.css";

/** Column spans (of 12) per honour, in the order of the content file. */
const spans = [6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4];

export function Honours() {
  return (
    <section id="honours" className="page section" aria-labelledby="honours-title">
      <SectionHead
        id="honours-title"
        title="Achievements"
        intro={`${honours.length} recognitions: national and college competitions, leadership, and selection for research.`}
      />

      <ul className={styles.grid}>
        {honours.map((h, i) => (
          <li key={h.id} id={`honour-${h.id}`} className={styles.item} data-span={spans[i] ?? 4}>
            <Spot padding="1.5rem" className={styles.card}>
              {(h.stat || h.date) && (
                <div className={styles.top}>
                  {h.stat ? (
                    <p className={styles.stat}>
                      <span className={styles.value}>{h.stat.value}</span>
                      <span className={styles.statLabel}>{h.stat.label}</span>
                    </p>
                  ) : (
                    <span />
                  )}
                  {h.date && <span className="badge">{formatDate(h.date)}</span>}
                </div>
              )}
              <h3 className={styles.title}>
                <Rich>{h.title}</Rich>
              </h3>
              <p className={styles.detail}>
                <Rich>{h.detail}</Rich>
              </p>
              {h.experience && (
                <ExpLink view={{ lane: "all", role: h.experience }} className={styles.link}>
                  See the role →
                </ExpLink>
              )}
            </Spot>
          </li>
        ))}
      </ul>
    </section>
  );
}
