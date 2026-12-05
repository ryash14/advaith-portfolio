import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { PublicationRow } from "@/components/PublicationRow";
import { ResearchFigure } from "@/components/research/ResearchFigure";
import { TocDetails, TocRail, type TocItem } from "@/components/research/ResearchToc";
import { researchOutputs, researchStatus } from "@/components/research/status";
import { Rich } from "@/components/Rich";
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
 * A research note in the Tufte/Distill manner: title page (facts in the
 * margin beside the summary), the figure, the text with a sticky index in the
 * margin, then back matter set on the grid (what I did, outputs, recognition,
 * methods) and the next note.
 */
export default async function ResearchPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const r = getResearch(slug);
  if (!r) notFound();

  const index = research.findIndex((x) => x.slug === r.slug);
  const num = index + 1;
  const next = research[(index + 1) % research.length];
  const status = researchStatus(r);
  const { published, manuscripts } = researchOutputs(r);
  const hasOutputs = published.length + manuscripts.length > 0;

  // Body sections, then back matter; numbered straight through like a paper.
  const body = r.sections.map((s) => ({ ...s, id: slugify(s.heading) }));
  const back = [
    { id: "what-i-did", label: "What I did" },
    ...(hasOutputs ? [{ id: "outputs", label: "Outputs" }] : []),
    ...(r.recognition?.length ? [{ id: "recognition", label: "Recognition" }] : []),
    { id: "methods", label: "Methods and data" },
  ];
  const toc: TocItem[] = [
    ...body.map((s, i) => ({ id: s.id, num: i + 1, label: s.heading })),
    ...back.map((s, i) => ({ id: s.id, num: body.length + i + 1, label: s.label })),
  ];
  const numOf = (id: string) => toc.find((t) => t.id === id)!.num;

  const facts = [
    { label: "Organisation", value: r.org, sub: r.place },
    { label: "Period", value: formatRange(r.period), mono: true },
    { label: "Role", value: r.role },
    ...(r.supervisor ? [{ label: "Supervisor", value: r.supervisor }] : []),
    ...(r.mentor ? [{ label: "Mentor", value: r.mentor }] : []),
    ...(status ? [{ label: "Status", value: status.text, href: hasOutputs ? "#outputs" : undefined }] : []),
  ];

  return (
    <article className={`page ${styles.note}`} aria-labelledby="note-title">
      {/* Title page */}
      <header className={styles.header}>
        <div className="grid">
          <p className="g-margin">
            <Link href={`/#note-${r.slug}`} className={styles.back}>
              <span className={styles.backArrow} aria-hidden>
                ←
              </span>
              Research
            </Link>
          </p>
        </div>

        <div className={`grid ${styles.titleRow}`}>
          <p className={`g-margin ${styles.index}`} aria-hidden>
            1.{num}
          </p>
          <h1 id="note-title" className={`g-wide display ${styles.title}`}>
            <Rich>{r.title}</Rich>
          </h1>
        </div>

        <div className={`grid ${styles.lead}`}>
          <dl className={`g-margin ${styles.facts}`}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd className={f.mono ? styles.mono : undefined}>
                  {f.href ? (
                    <a className="link" href={f.href}>
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                  {f.sub ? <span className={styles.sub}>, {f.sub}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
          <p className={`g-main lede ${styles.summary}`}>
            <Rich>{r.summary}</Rich>
          </p>
          <ResearchFigure research={r} num={num} className={styles.figure} />
        </div>
      </header>


      <div className={styles.compactToc}>
        <TocDetails items={toc} />
      </div>

      {/* Body: sticky index in the margin, text in the main column */}
      <div className={`grid ${styles.body}`}>
        <div className={`g-margin ${styles.tocCell}`}>
          <TocRail items={toc} />
        </div>
        <div className={`g-main ${styles.prose}`}>
          {body.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={styles.section}>
              <h2 id={`${s.id}-h`} className={styles.h2}>
                <span className={styles.h2num} aria-hidden>
                  {i + 1}
                </span>
                {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p}>
                  <Rich>{p}</Rich>
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>

      {/* Back matter: heads in the margin, like the home page */}
      <div className={styles.backMatter}>
        <BackSection id="what-i-did" num={numOf("what-i-did")} title="What I did">
          <ul className={`g-main ${styles.dashes}`}>
            {r.contributions.map((c) => (
              <li key={c}>
                <Rich>{c}</Rich>
              </li>
            ))}
          </ul>
        </BackSection>

        {hasOutputs ? (
          <section id="outputs" aria-labelledby="outputs-h" className={styles.backSection}>
            {[
              { key: "published", label: "Peer-reviewed", rows: published.map((p) => ({ kind: "publication", data: p }) as const) },
              { key: "manuscripts", label: "Manuscripts", rows: manuscripts.map((m) => ({ kind: "manuscript", data: m }) as const) },
            ]
              .filter((g) => g.rows.length)
              .map((g, gi) => (
                <Fragment key={g.key}>
                  <div className={`grid ${styles.backHead} ${gi > 0 ? styles.groupHead : ""}`}>
                    {gi === 0 ? (
                      <h2 id="outputs-h" className="g-margin">
                        <span className="section-num" aria-hidden>
                          {numOf("outputs")}
                        </span>
                        <span className="section-title">Outputs</span>
                      </h2>
                    ) : null}
                    <p className={`g-main ${styles.groupLabel}`}>
                      <span className="label">{g.label}</span>
                      <span className="meta">{g.rows.length}</span>
                    </p>
                  </div>
                  <div className={`rows ${styles.outputRows}`}>
                    {g.rows.map((item) => (
                      <PublicationRow key={item.data.id} item={item} showResearchLink={false} />
                    ))}
                  </div>
                </Fragment>
              ))}
          </section>
        ) : null}

        {r.recognition?.length ? (
          <BackSection id="recognition" num={numOf("recognition")} title="Recognition">
            <ul className={`g-main ${styles.dashes}`}>
              {r.recognition.map((x) => (
                <li key={x}>
                  <Rich>{x}</Rich>
                </li>
              ))}
            </ul>
          </BackSection>
        ) : null}

        <BackSection id="methods" num={numOf("methods")} title="Methods and data">
          <p className={`g-main ${styles.keywords}`}>
            {r.keywords.map((k, i) => (
              <Fragment key={k}>
                <Rich>{k}</Rich>
                {i < r.keywords.length - 1 ? ", " : ""}
              </Fragment>
            ))}
          </p>
        </BackSection>
      </div>

      {/* Next note */}
      <nav className={`grid ${styles.next}`} aria-label="Next research note">
        <p className={`g-margin ${styles.nextMargin}`}>
          <span className="label">Next note</span>
          <span className="meta">1.{research.indexOf(next) + 1}</span>
        </p>
        <div className={`g-main ${styles.nextMain}`}>
          <Link href={`/research/${next.slug}`} className={styles.nextLink}>
            <span className={styles.nextTitle}>
              <Rich>{next.title}</Rich>
            </span>
            <span className={styles.nextArrow} aria-hidden>
              {"\u00a0→"}
            </span>
          </Link>
          <p className={styles.nextMeta}>
            <span className={styles.nextOrg}>{next.org}</span>
            <span className="meta">{formatRange(next.period)}</span>
          </p>
        </div>
      </nav>
    </article>
  );
}

/** A back-matter section: numbered small-caps head in the margin, content in the main column. */
function BackSection({ id, num, title, children }: { id: string; num: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`grid ${styles.backSection} ${styles.backHead}`}>
      <h2 id={`${id}-h`} className="g-margin">
        <span className="section-num" aria-hidden>
          {num}
        </span>
        <span className="section-title">{title}</span>
      </h2>
      {children}
    </section>
  );
}
