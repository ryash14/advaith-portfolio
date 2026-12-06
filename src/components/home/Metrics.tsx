import type { ReactNode } from "react";
import { education, profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { honours } from "@/content/honours";
import { manuscripts, publications } from "@/content/publications";
import { Icon } from "../Icon";
import { ExpLink } from "./ExpLink";
import styles from "./Metrics.module.css";

type Metric = {
  /** Small drawing of the figure from its own data; decorative, the numbers say the same in text. */
  glyph?: ReactNode;
  value: string;
  label: string;
  sub: string;
  /** Section anchor to jump to; omitted for figures with nothing further to show. */
  href?: string;
  /** When set, the link also applies this Experience filter. */
  lane?: "internships";
};

const interns = experience.filter((e) => e.internship);
const internships = interns.length;
const cgpaNum = parseFloat(education[0].result.replace(/[^\d.]/g, "")) || 0;
const ielts = parseFloat(profile.english.result) || 0;

/** One tick per item; tone says which lane it belongs to. */
function Ticks({ tones }: { tones: string[] }) {
  return (
    <span className={styles.ticks} aria-hidden>
      {tones.map((t, i) => (
        <i key={i} data-tone={t} />
      ))}
    </span>
  );
}

function Bar({ value, max, segments }: { value: number; max: number; segments?: number }) {
  if (segments) {
    return (
      <span className={styles.segs} aria-hidden style={{ ["--n" as string]: segments }}>
        {Array.from({ length: segments }, (_, i) => (
          <i key={i} data-fill={Math.max(0, Math.min(1, (value / max) * segments - i))} style={{ ["--f" as string]: Math.max(0, Math.min(1, (value / max) * segments - i)) }} />
        ))}
      </span>
    );
  }
  return (
    <span className={styles.bar} aria-hidden>
      <i style={{ ["--w" as string]: `${Math.min(100, (value / max) * 100)}%` }} />
    </span>
  );
}
const cgpa = education[0].result.replace(/ /g, " ");

/** Every figure is counted from the content files, so adding an entry updates the page. */
const metrics: Metric[] = [
  {
    value: String(internships),
    label: "Internships and placements",
    sub: "Research, industry and early work",
    href: "#experience",
    lane: "internships",
    glyph: <Ticks tones={interns.map((e) => e.group)} />,
  },
  {
    value: String(honours.length),
    label: "Achievements",
    sub: "Competitions, leadership and recognition",
    href: "#honours",
    glyph: <Ticks tones={honours.map((h) => (h.stat ? "stat" : "plain"))} />,
  },
  {
    value: String(publications.length + manuscripts.length),
    label: "Papers and manuscripts",
    sub: `${publications.length} published · ${manuscripts.length} under review or in progress`,
    href: "#publications",
    glyph: (
      <Ticks tones={[...publications.map(() => "published"), ...manuscripts.map(() => "pending")]} />
    ),
  },
  {
    value: cgpa.replace(/ \/ 10$/, "").replace("CGPA ", ""),
    label: "CGPA, out of 10",
    sub: `B.E. Computer Science, ${education[0].institution}`,
    href: "#education",
    glyph: <Bar value={cgpaNum} max={10} />,
  },
  {
    value: profile.english.result,
    label: `${profile.english.test}, ${profile.english.detail.toLowerCase()}`,
    sub: "English proficiency",
    glyph: <Bar value={ielts} max={9} segments={9} />,
  },
];

/**
 * The record at a glance. Each figure is counted from the content and links to the
 * evidence for it: internships open the Experience filter, achievements and papers
 * jump to their sections.
 */
export function Metrics() {
  return (
    <ul className={styles.row} aria-label="Record at a glance">
      {metrics.map((m) => {
        const body = (
          <>
            <span className={styles.value}>{m.value}</span>
            {m.glyph && <span className={styles.glyph}>{m.glyph}</span>}
            <span className={styles.label}>{m.label}</span>
            <span className={styles.sub}>{m.sub}</span>
            {m.href && (
              <span className={styles.go} aria-hidden>
                <Icon name="external" size={12} />
              </span>
            )}
          </>
        );
        return (
          <li key={m.label}>
            {m.lane ? (
              <ExpLink view={{ lane: m.lane, role: null }} className={styles.cell}>
                {body}
              </ExpLink>
            ) : m.href ? (
              <a className={styles.cell} href={m.href}>
                {body}
              </a>
            ) : (
              <div className={styles.cell}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
