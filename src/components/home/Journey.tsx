"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { experience } from "@/content/experience";
import type { DateRange, Experience } from "@/content/types";
import { formatDate } from "@/lib/format";
import { setExpView, useExpView, type Lane } from "@/lib/expStore";
import { Rich } from "../Rich";
import { Segment } from "../ui/Segment";
import styles from "./Journey.module.css";

function range({ start, end }: DateRange): string {
  if (!end || end === start) return formatDate(start);
  return `${formatDate(start)} – ${formatDate(end)}`;
}

const sorted = [...experience].sort((a, b) => {
  const [x, y] = [a.period?.start ?? "", b.period?.start ?? ""];
  if (!x || !y) return x ? -1 : y ? 1 : 0;
  return y.padEnd(7, "-00").localeCompare(x.padEnd(7, "-00"));
});

const internships = experience.filter((x) => x.internship).length;

const laneName = { research: "Research", industry: "Industry", leadership: "Leadership" } as const;

/** Official logo when one has been supplied, otherwise a drawn monogram tile. */
function Logo({ e, size = 44 }: { e: Experience; size?: number }) {
  return (
    <span className={styles.logo} data-lane={e.group} style={{ width: size, height: size }} aria-hidden>
      {e.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/logos/${e.logo}`} alt="" width={size} height={size} />
      ) : (
        <span className={styles.monogram} data-long={(e.mark ?? "").length > 3 || undefined}>
          {e.mark ?? e.org.slice(0, 2)}
        </span>
      )}
    </span>
  );
}

const lanes = [
  { value: "all", label: "All" },
  { value: "internships", label: "Internships" },
  { value: "research", label: "Research" },
  { value: "industry", label: "Industry" },
  { value: "leadership", label: "Leadership" },
];

/** The same roles as a vertical timeline: newest first, the result of each role stated, details one click away. */
function Timeline({ list }: { list: Experience[] }) {
  return (
    <ol className={styles.tl}>
      {list.map((x) => {
        const lead = x.highlight ?? x.points[0];
        const rest = x.points.length ? x.points : [];
        return (
          <li key={x.id} className={styles.tlItem} data-lane={x.group}>
            <time className={styles.tlDate}>{x.period ? range(x.period) : "Dates not listed"}</time>
            <span className={styles.tlDot} aria-hidden />
            <article className={styles.tlBody}>
              <header className={styles.tlHead}>
                <Logo e={x} size={40} />
                <div className={styles.tlTitle}>
                  <h3 className={styles.tlOrg}>{x.org}</h3>
                  <p className={styles.tlRole}>{x.role}</p>
                </div>
              </header>
              <p className={styles.tlBadges}>
                {x.internship && <span className="badge">Internship</span>}
                <span className="badge" data-tone={x.group === "research" ? "accent" : undefined}>
                  {laneName[x.group]}
                </span>
                {x.place && <span className="badge">{x.place}</span>}
              </p>
              {lead && (
                <p className={styles.tlLead}>
                  <Rich>{lead}</Rich>
                </p>
              )}
              {rest.length > 1 && (
                <details className={styles.tlMore}>
                  <summary>All details</summary>
                  <ul className={styles.points}>
                    {rest.map((pt) => (
                      <li key={pt}>
                        <Rich>{pt}</Rich>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              {x.research && (
                <Link className={styles.more} href={`/research/${x.research}`}>
                  Read the research note →
                </Link>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}

const NARROW = "(max-width: 47.99rem)";
const subscribeNarrow = (cb: () => void) => {
  const mq = window.matchMedia(NARROW);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function Journey() {
  // Phones open on the timeline, wider screens on the panel; choosing a view overrides that.
  const narrow = useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches, () => false);
  const [picked, setView] = useState<string | null>(null);
  const view = picked ?? (narrow ? "timeline" : "panel");
  const { lane, role } = useExpView();
  const list =
    lane === "all"
      ? sorted
      : lane === "internships"
        ? sorted.filter((x) => x.internship)
        : sorted.filter((x) => x.group === lane);
  const found = list.findIndex((x) => x.id === role);
  const i = found < 0 ? 0 : found;
  const setI = (n: number) => setExpView({ role: list[n]?.id ?? null });
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const e = list[i];

  // A deep link to a role the filter hides: widen the filter so it shows.
  useEffect(() => {
    if (role && !list.some((x) => x.id === role) && experience.some((x) => x.id === role)) {
      setExpView({ lane: "all" });
    }
  }, [role, list]);

  const onKey = (ev: React.KeyboardEvent, idx: number) => {
    const n = list.length;
    const next =
      ev.key === "ArrowDown" || ev.key === "ArrowRight"
        ? (idx + 1) % n
        : ev.key === "ArrowUp" || ev.key === "ArrowLeft"
          ? (idx - 1 + n) % n
          : ev.key === "Home"
            ? 0
            : ev.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    ev.preventDefault();
    setI(next);
    refs.current[next]?.focus();
  };

  return (
    <section id="experience" className="page section" aria-labelledby="experience-title">
      <h2 id="experience-title" className={styles.heading}>
        Experience
      </h2>
      <p className={styles.count} role="status">
        {list.length} {lane === "all" ? "roles" : lane === "internships" ? "internships and placements" : "roles"} shown
        {lane === "all" && <> · {internships} internships and placements</>}
      </p>

      <div className={styles.lanes}>
        <Segment
          label="Experience view"
          items={[
            { value: "panel", label: "Panel" },
            { value: "timeline", label: "Timeline" },
          ]}
          value={view}
          onChange={setView}
        />
        <Segment
          label="Filter experience"
          items={lanes}
          value={lane}
          onChange={(v) => setExpView({ lane: v as Lane, role: null })}
        />
      </div>

      {view === "timeline" ? (
        <Timeline list={list} />
      ) : (
      <div className={styles.shell}>
        <div className={styles.list} role="tablist" aria-label="Roles" aria-orientation="vertical">
          {list.map((x, idx) => (
            <button
              key={x.id}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              role="tab"
              type="button"
              id={`${uid}-t-${x.id}`}
              aria-selected={idx === i}
              aria-controls={`${uid}-panel`}
              tabIndex={idx === i ? 0 : -1}
              className={styles.item}
              onClick={() => setI(idx)}
              onKeyDown={(ev) => onKey(ev, idx)}
            >
              <Logo e={x} />
              <span className={styles.itemText}>
                <span className={styles.itemOrg}>{x.org}</span>
                <span className={styles.itemMeta}>{x.period ? range(x.period) : x.role}</span>
              </span>
            </button>
          ))}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-t-${e.id}`} className={styles.panel} tabIndex={0}>
          <div className={styles.panelHead}>
            <Logo e={e} size={56} />
            <div>
              <h3 className={styles.org}>{e.org}</h3>
              <p className={styles.role}>{e.role}</p>
            </div>
          </div>
          <p className={styles.badges}>
            <span className="badge" data-tone={e.group === "research" ? "accent" : undefined}>
              {laneName[e.group]}
            </span>
            {e.internship && <span className="badge">Internship or placement</span>}
            {e.period && <span className="badge">{range(e.period)}</span>}
            {e.place && <span className="badge">{e.place}</span>}
          </p>
          <ul className={styles.points}>
            {(e.points.length ? e.points : e.highlight ? [e.highlight] : []).map((pt) => (
              <li key={pt}>
                <Rich>{pt}</Rich>
              </li>
            ))}
          </ul>
          {e.research && (
            <Link className={styles.more} href={`/research/${e.research}`}>
              Read the research note →
            </Link>
          )}
        </div>
      </div>
      )}
    </section>
  );
}
