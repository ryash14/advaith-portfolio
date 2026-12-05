import Link from "next/link";
import type { Education, Experience, Honour, Project } from "@/content/types";
import { formatDate, formatRange, isoDate } from "@/lib/format";
import { Rich } from "./Rich";
import { Entry } from "./Section";
import styles from "./Entries.module.css";

function Range({ period }: { period: Experience["period"] }) {
  if (!period) return null;
  return <span className={styles.range}>{formatRange(period)}</span>;
}

export function ExperienceEntry({ e }: { e: Experience }) {
  return (
    <Entry id={e.id} when={<Range period={e.period} />}>
      <h3 className={styles.org}>{e.org}</h3>
      <p className={styles.role}>{e.role}</p>
      {(e.unit || e.place) && <p className="meta">{[e.unit, e.place].filter(Boolean).join(", ")}</p>}
      {e.supervisor && <p className="meta">Supervisor: {e.supervisor}</p>}
      {e.points.length > 0 && (
        <ul className={styles.points}>
          {e.points.map((p) => (
            <li key={p}>
              <Rich>{p}</Rich>
            </li>
          ))}
        </ul>
      )}
      {e.research && (
        <p className={styles.more}>
          <Link href={`/research/${e.research}`}>Research summary</Link>
        </p>
      )}
    </Entry>
  );
}

export function EducationEntry({ e }: { e: Education }) {
  return (
    <Entry when={<span className={styles.range}>{formatRange(e.period)}</span>}>
      <h3 className={styles.org}>{e.institution}</h3>
      <p className={styles.role}>{e.qualification}</p>
      <p className="meta">{[e.detail, e.place].filter(Boolean).join(", ")}</p>
      <p className={styles.result}>{e.result}</p>
    </Entry>
  );
}

export function HonourEntry({ h }: { h: Honour }) {
  return (
    <Entry id={h.id} when={h.date ? <time dateTime={isoDate(h.date)}>{formatDate(h.date)}</time> : null}>
      <h3 className={styles.honour}>{h.title}</h3>
      <p className={styles.detail}>
        <Rich>{h.detail}</Rich>
      </p>
    </Entry>
  );
}

export function ProjectEntry({ p }: { p: Project }) {
  return (
    <Entry id={p.id} when={<span className={styles.range}>{formatRange(p.period)}</span>}>
      <h3 className={styles.org}>
        {p.url ? <a href={p.url}>{p.name}</a> : p.name}
      </h3>
      <p className={styles.role}>{p.tagline}</p>
      <ul className={styles.points}>
        {p.points.map((pt) => (
          <li key={pt}>
            <Rich>{pt}</Rich>
          </li>
        ))}
      </ul>
      <p className={`meta ${styles.stack}`}>{p.stack.join(", ")}</p>
    </Entry>
  );
}
