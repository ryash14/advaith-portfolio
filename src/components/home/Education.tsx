import { education } from "@/content/profile";
import { formatRange } from "@/lib/format";
import { SectionHead } from "../SectionHead";
import styles from "./Education.module.css";

/** Splits "CGPA 9.12 / 10" into a figure and its scale; "97.2%" has no scale. */
function figure(result: string): { value: string; unit: string } {
  const r = result.replace(/ /g, " ");
  const m = r.match(/^(CGPA )?([\d.]+)(?: \/ (\d+))?(%)?$/);
  if (!m) return { value: r, unit: "" };
  return { value: m[2] + (m[4] ?? ""), unit: m[1] ? `CGPA, out of ${m[3] ?? 10}` : "Percentage" };
}

/** All three stages side by side, newest first, each led by its result. */
export function Education() {
  return (
    <section id="education" className="page section" aria-labelledby="education-title">
      <SectionHead id="education-title" title="Education" intro="Results as recorded by each institution, from school to degree." />
      <ol className={styles.row}>
        {education.map((e) => {
          const f = figure(e.result);
          return (
            <li key={e.institution} className={styles.cell}>
              <p className={styles.level}>{e.level}</p>
              <p className={styles.value}>{f.value}</p>
              <p className={styles.unit}>{f.unit}</p>
              <h3 className={styles.inst}>{e.institution}</h3>
              <p className={styles.qual}>{e.qualification}</p>
              <p className={styles.meta}>
                {e.place} · {formatRange(e.period)}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
