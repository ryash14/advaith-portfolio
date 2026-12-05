import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DiurnalFigure } from "@/components/DiurnalFigure";
import { ManuscriptEntry, PublicationEntry } from "@/components/Publications";
import { Rich } from "@/components/Rich";
import { Section } from "@/components/Section";
import { manuscripts, publications } from "@/content/publications";
import { getResearch, research } from "@/content/research";
import { formatRange, plain } from "@/lib/format";
import styles from "./page.module.css";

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

export default async function ResearchPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) notFound();

  const pubs = publications.filter((p) => r.outputs.includes(p.id));
  const mss = manuscripts.filter((m) => r.outputs.includes(m.id));
  const index = research.findIndex((x) => x.slug === r.slug);
  const next = research[(index + 1) % research.length];

  return (
    <article>
      <header className={`wrap ${styles.header}`}>
        <p className={styles.crumb}>
          <Link href="/#research">Research</Link>
        </p>
        <h1 className={styles.title}>
          <Rich>{r.title}</Rich>
        </h1>
        <p className={styles.summary}>
          <Rich>{r.summary}</Rich>
        </p>
        <dl className={styles.facts}>
          <div>
            <dt>Period</dt>
            <dd>{formatRange(r.period)}</dd>
          </div>
          <div>
            <dt>Institution</dt>
            <dd>
              {r.org}, {r.place}
            </dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{r.role}</dd>
          </div>
          {r.supervisor && (
            <div>
              <dt>Supervisor</dt>
              <dd>{r.supervisor}</dd>
            </div>
          )}
        </dl>
        {r.diurnalFigure && (
          <div className={styles.figure}>
            <DiurnalFigure />
          </div>
        )}
      </header>

      <div className="wrap">
        {r.sections.map((s, i) => (
          <Section key={s.heading} id={`part-${i + 1}`} title={s.heading}>
            <div className={styles.prose}>
              {s.paragraphs.map((p) => (
                <p key={p}>
                  <Rich>{p}</Rich>
                </p>
              ))}
            </div>
          </Section>
        ))}

        {(pubs.length > 0 || mss.length > 0) && (
          <Section id="outputs" title="Outputs">
            {pubs.map((p) => (
              <PublicationEntry key={p.id} pub={p} showSummary={false} />
            ))}
            {mss.map((m) => (
              <ManuscriptEntry key={m.id} ms={{ ...m, research: undefined }} />
            ))}
          </Section>
        )}

        {r.recognition && (
          <Section id="recognition" title="Recognition">
            <ul className={styles.list}>
              {r.recognition.map((x) => (
                <li key={x}>
                  <Rich>{x}</Rich>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="keywords" title="Methods and data">
          <p className={styles.keywords}>
            <Rich>{r.keywords.join(", ")}</Rich>
          </p>
        </Section>

        <nav className={styles.next} aria-label="More research">
          <span className="meta">Next</span>
          <Link href={`/research/${next.slug}`}>
            <Rich>{next.title}</Rich>
          </Link>
        </nav>
      </div>
    </article>
  );
}
