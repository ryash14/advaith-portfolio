"use client";

import { useMemo, useState } from "react";
import data from "@/content/github.json";
import { links } from "@/content/profile";
import { Segment } from "../ui/Segment";
import styles from "./Contributions.module.css";

type Day = { date: string; count: number; level: number };
const days: Day[] = (data.days as [string, number, number][]).map(([date, count, level]) => ({ date, count, level }));

/** Days grouped into weeks (Sunday first), padded so every week has seven cells. */
function weeks(): (Day | null)[][] {
  const out: (Day | null)[][] = [];
  let week: (Day | null)[] = Array(new Date(days[0].date + "T00:00:00Z").getUTCDay()).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) {
      out.push(week);
      week = [];
    }
  }
  if (week.length) out.push([...week, ...Array(7 - week.length).fill(null)]);
  return out;
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function streaks() {
  let best = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i !== days.length - 1) break;
  }
  const busiest = days.reduce((a, b) => (b.count > a.count ? b : a));
  return { best, current, busiest };
}

const W = 7;
const H = 3.6;
const TOP = 46;

/** GitHub-style contribution graph with a flat Grid and an isometric Skyline view. */
export function Contributions() {
  const [view, setView] = useState("grid");
  const cols = useMemo(() => weeks(), []);
  const s = useMemo(() => streaks(), []);
  const x0 = 7 * W;

  return (
    <section id="github" className="page section" aria-labelledby="github-title">
      <h2 id="github-title" className="section-title">
        Open-source activity
      </h2>
      <div className={styles.card}>
        <div className={styles.head}>
          <div>
            <p className={styles.total}>
              <b>{data.total}</b> contributions in the last year
            </p>
            <p className={styles.sub}>
              Public activity on <a href={links.github.href}>GitHub</a>; work in private and organisation repositories is not counted.
            </p>
          </div>
          <Segment
            label="Contribution view"
            items={[
              { value: "grid", label: "Grid" },
              { value: "skyline", label: "Skyline" },
            ]}
            value={view}
            onChange={setView}
            size="sm"
          />
        </div>

        {view === "grid" ? (
          <svg className={styles.svg} viewBox={`0 0 ${cols.length * 13} ${7 * 13}`} role="img" aria-label={`Contribution grid: ${data.total} contributions in the last year`}>
            {cols.map((w, c) =>
              w.map((d, r) =>
                d ? (
                  <rect key={d.date} x={c * 13} y={r * 13} width={10} height={10} rx={2} className={styles[`l${d.level}` as "l0"]}>
                    <title>{`${d.count} on ${fmt(d.date)}`}</title>
                  </rect>
                ) : null,
              ),
            )}
          </svg>
        ) : (
          <svg
            className={styles.svg}
            viewBox={`0 0 ${(cols.length + 7) * W} ${(cols.length + 7) * H + TOP}`}
            role="img"
            aria-label={`Contribution skyline: ${data.total} contributions in the last year`}
          >
            {cols.map((w, c) =>
              w.map((d, r) => {
                if (!d) return null;
                const h = d.count ? 3 + Math.min(d.count, 12) * 3.4 : 1.2;
                const x = x0 + (c - r) * W;
                const y = TOP + (c + r) * H;
                return (
                  <g key={d.date} className={styles[`l${d.level}` as "l0"]}>
                    <polygon points={`${x},${y - h} ${x + W},${y - h + H} ${x},${y - h + 2 * H} ${x - W},${y - h + H}`} />
                    <polygon className={styles.left} points={`${x - W},${y - h + H} ${x},${y - h + 2 * H} ${x},${y + 2 * H} ${x - W},${y + H}`} />
                    <polygon className={styles.right} points={`${x + W},${y - h + H} ${x},${y - h + 2 * H} ${x},${y + 2 * H} ${x + W},${y + H}`} />
                    <title>{`${d.count} on ${fmt(d.date)}`}</title>
                  </g>
                );
              }),
            )}
          </svg>
        )}

        <ul className={styles.pills}>
          <li>
            Current streak <b>{s.current} days</b>
          </li>
          <li>
            Longest streak <b>{s.best} days</b>
          </li>
          <li>
            Busiest day{" "}
            <b>
              {s.busiest.count} on {fmt(s.busiest.date)}
            </b>
          </li>
        </ul>
      </div>
    </section>
  );
}
