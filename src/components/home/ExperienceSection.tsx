"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { experience, experienceGroups } from "@/content/experience";
import type { Experience, ExperienceGroup } from "@/content/types";
import { formatRange } from "@/lib/format";
import { ArrowRight, ChevronDown } from "../Icons";
import { Rich } from "../Rich";
import styles from "./ExperienceSection.module.css";

function initials(org: string) {
  const words = org.replace(/[^A-Za-z\s-]/g, "").split(/[\s-]+/).filter(Boolean);
  if (org.length <= 5) return org.slice(0, 4);
  return words
    .filter((w) => w[0] === w[0].toUpperCase())
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

const shortOrg: Record<string, string> = {
  "Indian Space Research Organisation": "ISRO",
  "Defence Research and Development Organisation": "DRDO",
  "CSIR-Indian Institute of Chemical Technology": "IICT",
};

function Row({ e, open, onToggle }: { e: Experience; open: boolean; onToggle: () => void }) {
  const id = useId();
  const hasDetails = e.points.length > 0;
  const mono = shortOrg[e.org] ?? initials(e.org);
  return (
    <li className={styles.row} data-open={open}>
      <button
        type="button"
        className={styles.head}
        aria-expanded={hasDetails ? open : undefined}
        aria-controls={hasDetails ? id : undefined}
        onClick={hasDetails ? onToggle : undefined}
        disabled={!hasDetails}
      >
        <span className={styles.mono} data-group={e.group} aria-hidden>
          {mono}
        </span>
        <span className={styles.who}>
          <span className={styles.org}>{e.org}</span>
          <span className={styles.role}>{e.role}</span>
        </span>
        <span className={`${styles.date} tabular`}>{e.period ? formatRange(e.period) : ""}</span>
        {hasDetails && <ChevronDown className={styles.chev} />}
      </button>
      {hasDetails && (
        <div id={id} className={styles.panel} hidden={!open}>
          <div className={styles.panelInner}>
            {(e.unit || e.supervisor) && (
              <p className={styles.sub}>
                {[e.unit, e.supervisor ? `Supervisor: ${e.supervisor}` : null].filter(Boolean).join(". ")}
              </p>
            )}
            <ul className={styles.points}>
              {e.points.map((p) => (
                <li key={p}>
                  <Rich>{p}</Rich>
                </li>
              ))}
            </ul>
            {e.research && (
              <Link href={`/research/${e.research}`} className={styles.more}>
                Read the research <ArrowRight />
              </Link>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

export function ExperienceSection() {
  const [group, setGroup] = useState<ExperienceGroup | "all">("all");
  const [open, setOpen] = useState<string | null>("isro-nrsc");
  const shown = experience.filter((e) => group === "all" || e.group === group);
  const tabs = [{ id: "all" as const, label: "All" }, ...experienceGroups];

  return (
    <section id="experience" className="section container" aria-labelledby="exp-title">
      <header className="section-head">
        <p className="section-label">Experience</p>
        <h2 id="exp-title" className="section-title">
          Eight internships and roles across research labs, industry and education
        </h2>
      </header>

      <div className={styles.tabs} role="group" aria-label="Filter experience">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={group === t.id} onClick={() => setGroup(t.id)}>
            {t.id === "leadership" ? "Leadership" : t.label}
          </button>
        ))}
      </div>

      <ul className={`card ${styles.list}`}>
        {shown.map((e) => (
          <Row key={e.id} e={e} open={open === e.id} onToggle={() => setOpen(open === e.id ? null : e.id)} />
        ))}
      </ul>
    </section>
  );
}
