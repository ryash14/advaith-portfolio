import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResearchFigure } from "@/components/research/ResearchFigure";
import { researchOutputs, researchStatus } from "@/components/research/status";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/Rich";
import { Spot } from "@/components/ui/Spot";
import { doiUrl } from "@/lib/format";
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

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * A research note as a clean article: one reading column under a plain title,
 * a wide figure, short sections, then what was done, outputs and the next note.
 */
export default async function ResearchPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) notFound();

  const index = research.findIndex((x) => x.slug === r.slug);
  const next = research[(index + 1) % research.length];
  const status = researchStatus(r);
  const { published, manuscripts } = researchOutputs(r);

  const facts = [
    { label: "Organisation", value: `${r.org}, ${r.place}` },
    { label: "Role", value: r.role },
    ...(r.supervisor ? [{ label: "Supervisor", value: r.supervisor }] : []),
    ...(r.mentor ? [{ label: "Mentor", value: r.mentor }] : []),
  ];

  return (
    <article className={styles.note} aria-labelledby="note-title">
      <header className={styles.header}>
        <p className={styles.meta}>
          <span>{formatRange(r.period)}</span>
          <span aria-hidden>·</span>
          <span>{r.org}</span>
          {status && (
            <span className="badge" data-tone="warn">
              {status.text}
            </span>
          )}
        </p>
        <h1 id="note-title" className={styles.title}>
          <Rich>{r.title}</Rich>
        </h1>
        <p className={styles.lede}>
          <Rich>{r.summary}</Rich>
        </p>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className={styles.stage}>
        <ResearchFigure research={r} num={index + 1} />
      </div>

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

        <section id="what-i-did" aria-labelledby="what-i-did-h">
          <h2 id="what-i-did-h">What I did</h2>
          <ul className={styles.list}>
            {r.contributions.map((c) => (
              <li key={c}>
                <Rich>{c}</Rich>
              </li>
            ))}
          </ul>
        </section>

        {published.length + manuscripts.length > 0 && (
          <section id="outputs" aria-labelledby="outputs-h">
            <h2 id="outputs-h">Outputs</h2>
            <ul className={styles.outputs}>
              {published.map((p) => (
                <li key={p.id}>
                  <p className={styles.badges}>
                    <span className="badge" data-tone="ok">
                      Published
                    </span>
                    <span className="badge">{p.role}</span>
                    <span className="badge">{p.year}</span>
                  </p>
                  <a className={styles.outTitle} href={doiUrl(p.doi)}>
                    <Rich>{p.title}</Rich>
                  </a>
                  <p className={styles.venue}>
                    <i>{p.venue}</i>
                    {p.locator ? ` ${p.locator}` : ""}
                  </p>
                </li>
              ))}
              {manuscripts.map((m) => (
                <li key={m.id}>
                  <p className={styles.badges}>
                    <span className="badge" data-tone={m.status ? "warn" : undefined}>
                      {m.status ?? "In progress"}
                    </span>
                    <span className="badge">{m.role}</span>
                  </p>
                  <span className={styles.outTitle}>
                    <Rich>{m.title}</Rich>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {r.recognition?.length ? (
          <section id="recognition" aria-labelledby="recognition-h">
            <h2 id="recognition-h">Recognition</h2>
            <ul className={styles.list}>
              {r.recognition.map((x) => (
                <li key={x}>
                  <Rich>{x}</Rich>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="methods" aria-labelledby="methods-h">
          <h2 id="methods-h">Methods and data</h2>
          <ul className={styles.chips}>
            {r.keywords.map((k) => (
              <li key={k} className="chip">
                <Rich>{k}</Rich>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <nav className={styles.next} aria-label="Next research note">
        <Link href={`/research/${next.slug}`} className="">
          <Spot padding="1.5rem" className={styles.nextCard}>
            <span className="label">Next note</span>
            <span className={styles.nextTitle}>
              <Rich>{next.title}</Rich>
            </span>
            <span className={styles.nextMeta}>
              {next.org} · {formatRange(next.period)} <Icon name="arrowUp" size={14} />
            </span>
          </Spot>
        </Link>
      </nav>
    </article>
  );
}
