import { education, profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { honours } from "@/content/honours";
import { manuscripts, publications } from "@/content/publications";
import { Icon } from "../Icon";
import { ExpLink } from "./ExpLink";
import styles from "./Metrics.module.css";

type Metric = {
  value: string;
  label: string;
  sub: string;
  /** Section anchor to jump to; omitted for figures with nothing further to show. */
  href?: string;
  /** When set, the link also applies this Experience filter. */
  lane?: "internships";
};

const internships = experience.filter((e) => e.internship).length;
const cgpa = education[0].result.replace(/ /g, " ");

/** Every figure is counted from the content files, so adding an entry updates the page. */
const metrics: Metric[] = [
  {
    value: String(internships),
    label: "Internships and placements",
    sub: "Research, industry and early work",
    href: "#experience",
    lane: "internships",
  },
  {
    value: String(honours.length),
    label: "Achievements",
    sub: "Competitions, leadership and recognition",
    href: "#honours",
  },
  {
    value: String(publications.length + manuscripts.length),
    label: "Papers and manuscripts",
    sub: `${publications.length} published · ${manuscripts.length} under review or in progress`,
    href: "#publications",
  },
  {
    value: cgpa.replace(/ \/ 10$/, "").replace("CGPA ", ""),
    label: "CGPA, out of 10",
    sub: `B.E. Computer Science, ${education[0].institution}`,
    href: "#education",
  },
  {
    value: profile.english.result,
    label: `${profile.english.test}, ${profile.english.detail.toLowerCase()}`,
    sub: "English proficiency",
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
