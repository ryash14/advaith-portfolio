"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { projects } from "@/content/honours";
import { research } from "@/content/research";
import type { Project } from "@/content/types";
import { formatRange } from "@/lib/format";
import { Icon } from "../Icon";
import { Drawer } from "../projects/Drawer";
import drawerStyles from "../projects/Projects.module.css";
import { Rich } from "../Rich";
import { Segment } from "../ui/Segment";
import { Co2Visual } from "../visuals/Co2Visual";
import { MaritimeVisual } from "../visuals/MaritimeVisual";
import { No2Visual } from "../visuals/No2Visual";
import styles from "./Work.module.css";

const visuals = { co2: Co2Visual, no2: No2Visual, maritime: MaritimeVisual };

type Tile = {
  id: string;
  span: 5 | 7;
  kind: "Research" | "Project";
  title: string;
  blurb: ReactNode;
  meta: string;
  stage: ReactNode;
  href?: string;
  project?: Project;
  label: string;
};

function Window({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <div className={styles.window}>
      <div className={styles.chrome}>
        <span className={styles.dots} aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.winTitle}>{title}</span>
        {note && <span className={styles.note}>{note}</span>}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

function Nodes({ stages }: { stages: string[] }) {
  return (
    <ol className={styles.nodes}>
      {stages.map((s, i) => (
        <li key={s} style={{ ["--i" as string]: i }}>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

const byId = (id: string) => projects.find((p) => p.id === id)!;
const res = (slug: string) => research.find((r) => r.slug === slug)!;

function researchTile(slug: string, span: 5 | 7): Tile {
  const r = res(slug);
  const Visual = visuals[r.visual];
  return {
    id: `r-${slug}`,
    span,
    kind: "Research",
    title: r.short,
    blurb: <Rich>{r.homeOutcome ?? r.outcome}</Rich>,
    meta: r.org,
    href: `/research/${slug}`,
    label: `Research note: ${r.short}`,
    stage: (
      <Window title={r.short} note="Schematic, not data">
        <Visual />
      </Window>
    ),
  };
}

function projectTile(id: string, span: 5 | 7): Tile {
  const p = byId(id);
  return {
    id: `p-${id}`,
    span,
    kind: "Project",
    title: p.name,
    blurb: <Rich>{p.tagline}</Rich>,
    meta: formatRange(p.period),
    project: p,
    label: `View architecture and details: ${p.name}`,
    stage: p.image ? (
      <Window title={p.name} note="Screenshot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.shot} src={p.image.src} alt={p.image.alt} loading="lazy" />
      </Window>
    ) : (
      <Window title={`${p.name} · architecture`} note="Schematic, not data">
        <Nodes stages={p.architecture} />
      </Window>
    ),
  };
}

const tiles: Tile[] = [
  researchTile("hourly-surface-co2", 7),
  researchTile("no2-reconstruction", 5),
  projectTile("anantha", 5),
  researchTile("satellite-ai", 7),
  projectTile("heykrishna", 7),
  projectTile("serenity", 5),
];

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const [kind, setKind] = useState("all");
  const trigger = useRef<HTMLElement | null>(null);
  const shown = tiles.filter((t) => kind === "all" || (kind === "research" ? t.kind === "Research" : t.kind === "Project"));

  return (
    <section id="work" className="page section" aria-labelledby="work-title">
      <h2 id="work-title" className={styles.heading}>
        Selected work
      </h2>

      <div className={styles.filter}>
        <Segment
          label="Filter work"
          items={[
            { value: "all", label: "All" },
            { value: "research", label: "Research" },
            { value: "project", label: "Projects" },
          ]}
          value={kind}
          onChange={setKind}
        />
      </div>

      <ul className={styles.grid}>
        {shown.map((t, n) => {
          const inner = (
            <>
              <div className={styles.stage}>{t.stage}</div>
              <div className={styles.caption}>
                <p className={styles.title}>
                  <span className={styles.name}>{t.title}</span> <span className={styles.blurb}>{t.blurb}</span>
                </p>
                <p className={styles.meta}>
                  <span className="badge" data-tone={t.kind === "Research" ? "accent" : undefined}>
                    {t.kind}
                  </span>
                  <span>{t.meta}</span>
                  {t.project && (
                    <span className={styles.tags}>
                      {t.project.stack.slice(0, 3).map((x) => (
                        <span key={x} className="chip">
                          {x}
                        </span>
                      ))}
                    </span>
                  )}
                  <span className={styles.go} aria-hidden>
                    {t.kind === "Research" ? "Read" : "Details"} <Icon name="arrowUp" size={12} />
                  </span>
                </p>
              </div>
            </>
          );
          return (
            <li key={t.id} className={styles.tile} data-span={n % 4 === 0 || n % 4 === 3 ? 7 : 5}>
              {t.href ? (
                <Link href={t.href} className={`${styles.hit}`} aria-label={t.label}>
                  {inner}
                </Link>
              ) : (
                <button
                  type="button"
                  className={`${styles.hit}`}
                  aria-label={t.label}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setOpen(t.project!);
                  }}
                >
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <Drawer
        open={open !== null}
        title={open?.name ?? ""}
        onClose={() => {
          setOpen(null);
          trigger.current?.focus();
        }}
      >
        {open && (
          <>
            <p className="meta">{formatRange(open.period)}</p>
            <dl className={styles.pc}>
              <div>
                <dt className="label">Problem</dt>
                <dd>{open.problem}</dd>
              </div>
              <div>
                <dt className="label">Outcome</dt>
                <dd>{open.outcome}</dd>
              </div>
            </dl>
            <div className={styles.drawerStage}>
              <Window title={`${open.name} · architecture`} note="Schematic, not data">
                <Nodes stages={open.architecture} />
              </Window>
            </div>
            {open.image && (
              <figure className={styles.fig}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={open.image.src} alt={open.image.alt} loading="lazy" />
                <figcaption>{open.image.note}</figcaption>
              </figure>
            )}
            <h4 className="label">What was built</h4>
            <ul className={drawerStyles.points}>
              {open.points.map((pt) => (
                <li key={pt}>
                  <Rich>{pt}</Rich>
                </li>
              ))}
            </ul>
            {open.url && (
              <p>
                <a className="btn" href={open.url} target="_blank" rel="noreferrer">
                  Open live demo ↗
                </a>
              </p>
            )}
            <h4 className="label">Stack</h4>
            <ul className={drawerStyles.stack}>
              {open.stack.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </>
        )}
      </Drawer>
    </section>
  );
}
