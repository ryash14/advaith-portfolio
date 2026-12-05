import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { Rich } from "@/components/Rich";
import { Co2Visual } from "@/components/visuals/Co2Visual";
import { MaritimeVisual } from "@/components/visuals/MaritimeVisual";
import { No2Visual } from "@/components/visuals/No2Visual";
import { manuscripts, publications } from "@/content/publications";
import { getResearch, research } from "@/content/research";
import { doiUrl, formatRange, plain } from "@/lib/format";
import styles from "./page.module.css";

const visuals = { co2: Co2Visual, no2: No2Visual, maritime: MaritimeVisual };

export function generateStaticParams() {
  return research.map((r) => ({ slug: r.slug }));
}

/** Only the research pages listed in content exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) return {};
  return {
    title: plain(r.title),
    description: plain(r.summary),
    alternates: { canonical: `/research/${r.slug}` },
    openGraph: { title: plain(r.title), description: plain(r.summary), url: `/research/${r.slug}`, type: "article" },
  };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function ResearchPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) notFound();

  const Visual = visuals[r.visual];
  const pubs = publications.filter((p) => r.outputs.includes(p.id));
  const mss = manuscripts.filter((m) => r.outputs.includes(m.id));
  const index = research.findIndex((x) => x.slug === r.slug);
  const next = research[(index + 1) % research.length];
  const facts = [
    { label: "Period", value: formatRange(r.period) },
    { label: "Institution", value: `${r.org}, ${r.place}` },
    { label: "Role", value: r.role },
    ...(r.supervisor ? [{ label: "Supervisor", value: r.supervisor }] : []),
  ];

  return (
    <article className="container">
      <header className={styles.header}>
        <Link href="/#research" className={styles.back}>
          <ArrowRight style={{ transform: "rotate(180deg)" }} /> All research
        </Link>
        <h1 className={`rise ${styles.title}`}>
          <Rich>{r.title}</Rich>
        </h1>
        <p className={`rise ${styles.summary}`} style={{ "--i": 1 } as React.CSSProperties}>
          <Rich>{r.summary}</Rich>
        </p>
        <ul className={`rise ${styles.tags}`} style={{ "--i": 2 } as React.CSSProperties} aria-label="Tags">
          {r.tags.map((t) => (
            <li key={t.label} className="pill" data-tone={t.tone}>
              {t.label}
            </li>
          ))}
        </ul>
      </header>

      <div className={`card rise ${styles.media}`} style={{ "--i": 3 } as React.CSSProperties}>
        <Visual />
      </div>
      <p className={styles.caption}>Illustration of the idea, not data.</p>

      <dl className={styles.facts}>
        {facts.map((f) => (
          <div key={f.label} className="card">
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.body}>
        <nav className={styles.toc} aria-label="On this page">
          <p>On this page</p>
          <ul>
            {r.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slugify(s.heading)}`}>{s.heading}</a>
              </li>
            ))}
            {(pubs.length > 0 || mss.length > 0) && (
              <li>
                <a href="#outputs">Outputs</a>
              </li>
            )}
          </ul>
        </nav>

        <div className={styles.prose}>
          {r.sections.map((s) => (
            <section key={s.heading} id={slugify(s.heading)} aria-labelledby={`${slugify(s.heading)}-h`}>
              <h2 id={`${slugify(s.heading)}-h`}>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>
                  <Rich>{p}</Rich>
                </p>
              ))}
            </section>
          ))}

          {(pubs.length > 0 || mss.length > 0) && (
            <section id="outputs" aria-labelledby="outputs-h">
              <h2 id="outputs-h">Outputs</h2>
              <ul className={styles.outputs}>
                {pubs.map((p) => (
                  <li key={p.id} className="card">
                    <div className={styles.outPills}>
                      <span className="pill" data-tone="accent">
                        {p.role}
                      </span>
                      <span className="pill" data-tone="ok">
                        Published {p.year}
                      </span>
                    </div>
                    <a href={doiUrl(p.doi)} className={styles.outTitle}>
                      <Rich>{p.title}</Rich> <ArrowUpRight />
                    </a>
                    <p className={styles.outVenue}>
                      <em>{p.venue}</em> {p.locator}
                    </p>
                  </li>
                ))}
                {mss.map((m) => (
                  <li key={m.id} className="card">
                    <div className={styles.outPills}>
                      <span className="pill" data-tone={m.role === "First author" ? "accent" : undefined}>
                        {m.role}
                      </span>
                      <span className="pill" data-tone="warn">
                        {m.status ?? "In progress"}
                      </span>
                    </div>
                    <p className={styles.outTitle}>
                      <Rich>{m.title}</Rich>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {r.recognition && (
            <section aria-labelledby="rec-h">
              <h2 id="rec-h">Recognition</h2>
              <ul className={styles.list}>
                {r.recognition.map((x) => (
                  <li key={x}>
                    <Rich>{x}</Rich>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="methods-h">
            <h2 id="methods-h">Methods and data</h2>
            <ul className={styles.keywords}>
              {r.keywords.map((k) => (
                <li key={k} className="pill">
                  <Rich>{k}</Rich>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <Link href={`/research/${next.slug}`} className={`card ${styles.next}`}>
        <span className={styles.nextLabel}>Next research</span>
        <span className={styles.nextTitle}>
          <Rich>{next.title}</Rich>
        </span>
        <ArrowRight className={styles.nextArrow} />
      </Link>
    </article>
  );
}
