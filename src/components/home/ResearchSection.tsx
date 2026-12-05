import Link from "next/link";
import { research } from "@/content/research";
import { formatRange } from "@/lib/format";
import { ArrowRight } from "../Icons";
import { Rich } from "../Rich";
import { Co2Visual } from "../visuals/Co2Visual";
import { MaritimeVisual } from "../visuals/MaritimeVisual";
import { No2Visual } from "../visuals/No2Visual";
import styles from "./ResearchSection.module.css";

const visuals = { co2: Co2Visual, no2: No2Visual, maritime: MaritimeVisual };

export function ResearchSection() {
  return (
    <section id="research" className="section container" aria-labelledby="research-title">
      <header className="section-head">
        <p className="section-label">Research</p>
        <h2 id="research-title" className="section-title">
          Recovering what satellites do not observe directly
        </h2>
        <p className="section-lede">
          Three problems I have worked on, from atmospheric gases to ships at sea. The illustrations are live sketches
          of each idea, not data.
        </p>
      </header>

      <div className={styles.list}>
        {research.map((r, i) => {
          const Visual = visuals[r.visual];
          return (
            <article key={r.slug} className={`card ${styles.item}`} data-flip={i % 2 === 1} aria-labelledby={`r-${r.slug}`}>
              <div className={styles.media}>
                <Visual />
              </div>
              <div className={styles.body}>
                <p className={styles.meta}>
                  <span>{r.org}</span>
                  <span className="tabular">{formatRange(r.period)}</span>
                </p>
                <h3 id={`r-${r.slug}`} className={styles.title}>
                  <Link href={`/research/${r.slug}`}>
                    <Rich>{r.title}</Rich>
                  </Link>
                </h3>
                <p className={styles.outcome}>
                  <Rich>{r.outcome}</Rich>
                </p>
                <ul className={styles.tags} aria-label="Tags">
                  {r.tags.map((t) => (
                    <li key={t.label} className="pill" data-tone={t.tone}>
                      {t.label}
                    </li>
                  ))}
                </ul>
                <Link href={`/research/${r.slug}`} className={styles.more}>
                  Read the research <ArrowRight />
                  <span className="visually-hidden">: {r.short}</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
