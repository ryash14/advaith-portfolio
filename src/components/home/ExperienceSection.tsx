import Link from "next/link";
import { experience, experienceGroups } from "@/content/experience";
import type { DateRange, Experience } from "@/content/types";
import { formatDate } from "@/lib/format";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import styles from "./ExperienceSection.module.css";

/**
 * Journal-style ranges for the ledger margin:
 *   2023 → 2024           "2023 – 24"
 *   May 2024 → Oct 2024   "May – Oct 2024"
 *   Oct 2025 → May 2026   "Oct 2025 – May 2026"
 *   May 2026 → present    "May 2026 – Present"
 */
function ledgerRange({ start, end }: DateRange): string {
  if (!end || end === start) return formatDate(start).replace("Sept", "Sep");
  // en-GB writes "Sept"; journals and the mono column want three letters
  const s = formatDate(start).replace("Sept", "Sep");
  const e = formatDate(end).replace("Sept", "Sep");
  const yearOnly = /^\d{4}$/;
  if (yearOnly.test(start) && yearOnly.test(end) && start.slice(0, 2) === end.slice(0, 2)) {
    return `${start} – ${end.slice(2)}`;
  }
  const [sm, sy] = s.split(" ");
  const [em, ey] = e.split(" ");
  if (sy && ey && sy === ey) return `${sm} – ${em} ${ey}`;
  return `${s} – ${e}`;
}

function Entry({ e }: { e: Experience }) {
  const quiet = e.unit || e.supervisor;

  return (
    <li id={`exp-${e.id}`} className={`grid ${styles.row}`} data-compact={e.points.length === 0 || undefined}>
      <p className={`g-margin ${styles.margin}`}>
        {e.period && <span className={`meta ${styles.dates}`}>{ledgerRange(e.period)}</span>}
        {e.place && <span className="label">{e.place}</span>}
      </p>

      <div className={`g-main ${styles.main}`}>
        <h4 className={`h3 ${styles.org}`}>{e.org}</h4>
        <p className={styles.role}>{e.role}</p>
        {quiet && (
          <p className={`small ${styles.quiet}`}>
            {e.unit}
            {e.supervisor && (
              <>
                {e.unit ? ", supervised by " : "Supervised by "}
                <span className={styles.nowrap}>{e.supervisor}</span>
              </>
            )}
          </p>
        )}

        {e.points.length > 0 && (
          <ul className={`small ${styles.points}`}>
            {e.points.map((pt) => (
              <li key={pt}>
                <Rich>{pt}</Rich>
              </li>
            ))}
          </ul>
        )}

        {e.research && (
          <Link className={`action ${styles.note}`} href={`/research/${e.research}`}>
            Research note <span aria-hidden>→</span>
            <span className="visually-hidden">: {e.org}</span>
          </Link>
        )}
      </div>
    </li>
  );
}

/**
 * 3 Experience: a ledger, always open. Dates and place in the margin; organisation,
 * role and what was done in the main column, so the page scans like a CV.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="page section" aria-labelledby="experience-title">
      <SectionHead num="3" id="experience-title" title="Experience" />

      {experienceGroups.map((g) => {
        const items = experience.filter((e) => e.group === g.id);
        if (items.length === 0) return null;
        return (
          <div key={g.id} className={styles.group} role="group" aria-labelledby={`exp-group-${g.id}`}>
            <h3 id={`exp-group-${g.id}`} className={`grid ${styles.groupHead}`}>
              <span className="g-margin label">{g.label}</span>
            </h3>
            <ol className={styles.list}>
              {items.map((e) => (
                <Entry key={e.id} e={e} />
              ))}
            </ol>
          </div>
        );
      })}
    </section>
  );
}
