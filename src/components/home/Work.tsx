"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";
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

const Blueprint = dynamic(() => import("../ui/interactive-workflow-blueprint"), {
  ssr: false,
  loading: () => <div style={{ minHeight: "15rem" }} aria-hidden />,
});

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
  tags: string[];
  /** Plain facts shown under the description. */
  facts: { k: string; v: string }[];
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
    tags: r.keywords.slice(0, 4),
    facts: [
      { k: "Role", v: r.role },
      { k: "Where", v: `${r.org}, ${r.place}` },
      { k: "When", v: formatRange(r.period) },
    ],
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
    tags: p.stack.slice(0, 5),
    facts: [
      { k: "Problem", v: p.problem },
      { k: "What it does", v: p.outcome },
      { k: "When", v: formatRange(p.period) },
    ],
    stage: p.image ? (
      <Window title={p.name} note="Screenshot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.shot} src={p.image.src} alt={p.image.alt} loading="lazy" />
      </Window>
    ) : (
      <Window title={`${p.name} · architecture`} note="Schematic, not data">
        <Blueprint stages={p.architecture} title={p.name} />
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
  const [sel, setSel] = useState("");
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const trigger = useRef<HTMLElement | null>(null);
  const shown = tiles.filter((t) => kind === "all" || (kind === "research" ? t.kind === "Research" : t.kind === "Project"));

  const cur = shown.find((t) => t.id === sel) ?? shown[0];
  const idx = shown.indexOf(cur);
  const nextTile = shown[idx + 1];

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
          onChange={(v) => {
            setKind(v);
            setSel("");
          }}
        />
      </div>

      <div className={styles.showcase}>
        <div className={styles.rail}>
          <p className={styles.railHead} id={`${uid}-rail`}>
            <span>All work</span>
            <span className={styles.railCount}>
              {idx + 1} of {shown.length}
            </span>
          </p>
          <p className={styles.swipe} aria-hidden>
            Tap a title to switch. Swipe for more →
          </p>
        <div className={styles.strip} role="tablist" aria-labelledby={`${uid}-rail`} aria-label="Choose a piece of work" aria-orientation="horizontal">
          {shown.map((t, n) => (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[n] = el;
              }}
              role="tab"
              type="button"
              id={`${uid}-tab-${t.id}`}
              aria-selected={t.id === cur.id}
              aria-controls={`${uid}-panel`}
              tabIndex={t.id === cur.id ? 0 : -1}
              className={styles.tab}
              onClick={() => setSel(t.id)}
              onKeyDown={(e) => {
                const last = shown.length - 1;
                const next = e.key === "ArrowRight" ? Math.min(last, n + 1) : e.key === "ArrowLeft" ? Math.max(0, n - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
                if (next < 0) return;
                e.preventDefault();
                setSel(shown[next].id);
                tabs.current[next]?.focus();
              }}
            >
              <span className={styles.tabNum}>{String(n + 1).padStart(2, "0")}</span>
              <span className={styles.tabTitle}>{t.title}</span>
              <span className={styles.tabMeta}>{t.kind === "Research" ? "Research" : "Project"}</span>
            </button>
          ))}
        </div>
        </div>

        <div className={styles.main}>
        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${cur.id}`}
          className={styles.panel}
          key={cur.id}
        >
          <div className={styles.bigStage}>{cur.stage}</div>
          <div className={styles.detail}>
            <div className={styles.dMain}>
              <h3 className={styles.dTitle}>{cur.title}</h3>
              <p className={styles.dBlurb}>{cur.blurb}</p>
              <p className={styles.dMeta}>
                <span className="badge" data-tone={cur.kind === "Research" ? "accent" : undefined}>
                  {cur.kind}
                </span>
                <span>{cur.meta}</span>
              </p>
              <dl className={styles.facts}>
                {cur.facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              <ul className={styles.tags} aria-label="Topics">
                {cur.tags.map((x) => (
                  <li key={x} className="chip">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.actions}>
              {cur.href ? (
                <Link href={cur.href} className={styles.primary}>
                  Read the research note <Icon name="external" size={14} />
                </Link>
              ) : (
                <button
                  type="button"
                  className={styles.primary}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setOpen(cur.project!);
                  }}
                >
                  Architecture and details <Icon name="external" size={14} />
                </button>
              )}
              {nextTile && (
                <button type="button" className={styles.secondary} onClick={() => setSel(nextTile.id)}>
                  Next: {nextTile.title} →
                </button>
              )}
              {cur.project?.url && (
                <a className={styles.secondary} href={cur.project.url} target="_blank" rel="noreferrer">
                  Live demo <Icon name="external" size={14} />
                </a>
              )}
            </div>
          </div>
        </div>

        </div>
      </div>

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
            {open.image && (
              <figure className={styles.fig}>
                <img src={open.image.src} alt={open.image.alt} loading="lazy" />
                <figcaption>{open.image.note}</figcaption>
              </figure>
            )}
            <p className={styles.lead}>{open.outcome}</p>
            <p className={styles.dMeta}>
              <span className="badge">Project</span>
              <span>{formatRange(open.period)}</span>
            </p>

            <h4 className={styles.sub}>The problem</h4>
            <p className={styles.para}>{open.problem}</p>

            <h4 className={styles.sub}>How it works</h4>
            <ol className={styles.flow}>
              {open.architecture.map((st, n) => (
                <li key={st}>
                  <span className={styles.step}>{n + 1}</span>
                  {st}
                </li>
              ))}
            </ol>

            <h4 className={styles.sub}>What was built</h4>
            <ul className={drawerStyles.points}>
              {open.points.map((pt) => (
                <li key={pt}>
                  <Rich>{pt}</Rich>
                </li>
              ))}
            </ul>

            <h4 className={styles.sub}>Stack</h4>
            <ul className={drawerStyles.stack}>
              {open.stack.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>

            {open.url && (
              <p>
                <a className={styles.primary} href={open.url} target="_blank" rel="noreferrer">
                  Open the live demo <Icon name="external" size={14} />
                </a>
              </p>
            )}
          </>
        )}
      </Drawer>
    </section>
  );
}
