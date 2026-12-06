import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, publicationsJsonLd } from "@/lib/jsonld";
import { buildDossier } from "@/lib/dossier";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "For AI agents and reviewers",
  description: "A plain, structured account of the record on this site, for AI agents and automated reviewers.",
  alternates: { canonical: "/agents" },
};

/**
 * A text-first version of the whole record. Semantic headings, definition lists and
 * no scripts needed, so a crawler, a screen reader and a person all read the same thing.
 */
export default function Agents() {
  const d = buildDossier();
  const g = d.atAGlance;
  return (
    <article className={`page ${styles.page}`} aria-labelledby="agents-title">
      <header className={styles.head}>
        <p className="label">Agent guide</p>
        <h1 id="agents-title" className={styles.title}>
          {d.identity.name}
        </h1>
        <p className={styles.lede}>{d.identity.summary}</p>
        <p className={styles.formats}>
          Same content as: <a href="/agents.md">Markdown</a> · <a href="/agents.json">JSON</a> · <a href="/llms.txt">llms.txt</a> ·{" "}
          <Link href="/cv">CV</Link> · <Link href="/">interactive site</Link>
        </p>
      </header>

      <section aria-labelledby="a-facts">
        <h2 id="a-facts">Quick facts</h2>
        <dl className={styles.dl}>
          <dt>Current role</dt>
          <dd>
            {d.identity.currentRole}. {d.identity.currentWork}
          </dd>
          <dt>Education</dt>
          <dd>
            {d.education[0].qualification}, {d.education[0].institution}: {d.education[0].result} ({d.education[0].period})
          </dd>
          <dt>English</dt>
          <dd>{d.identity.english}</dd>
          <dt>Record</dt>
          <dd>
            {g.internshipsAndPlacements} internships and placements; {g.achievements} achievements; {g.publishedPapers} published papers;{" "}
            {g.underReviewOrInProgress} under review or in progress; {g.certificatesAndLettersOpenable}+ certificates and letters.
          </dd>
          <dt>Contact</dt>
          <dd>
            <a href={`mailto:${d.identity.email}`}>{d.identity.email}</a> · <a href={d.links.linkedin}>LinkedIn</a> ·{" "}
            <a href={d.links.github}>GitHub</a> · <a href={d.links.semanticScholar}>Semantic Scholar</a>
          </dd>
        </dl>
      </section>

      <section aria-labelledby="a-pub">
        <h2 id="a-pub">Published papers (peer-reviewed, with DOI)</h2>
        <ol className={styles.list}>
          {d.publishedPapers.map((p) => (
            <li key={p.doi}>
              <h3>
                <a href={p.url}>{p.title}</a>
              </h3>
              <p>
                {p.authors.join(", ")}. <i>{p.venue}</i> ({p.year}). {p.applicantRole}. DOI {p.doi}.
              </p>
              <p>{p.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="a-ms">
        <h2 id="a-ms">Under review or in progress (not published)</h2>
        <ol className={styles.list}>
          {d.underReviewOrInProgress.map((m) => (
            <li key={m.title}>
              <h3>{m.title}</h3>
              <p>
                Status: {m.status}. {m.form}. {m.applicantRole}. {m.note}
              </p>
              {m.summary && <p>{m.summary}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="a-res">
        <h2 id="a-res">Research</h2>
        <ol className={styles.list}>
          {d.research.map((r) => (
            <li key={r.url}>
              <h3>
                <a href={r.url}>{r.title}</a>
              </h3>
              <p>
                {r.organisation}, {r.period}. {r.role}
                {r.supervisor ? `. Supervisor: ${r.supervisor}` : ""}.
              </p>
              <p>{r.summary}</p>
              <ul>
                {r.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="a-exp">
        <h2 id="a-exp">Experience</h2>
        <ol className={styles.list}>
          {d.experience.map((e) => (
            <li key={e.organisation + e.role}>
              <h3>
                {e.role}, {e.organisation}
              </h3>
              <p>
                {e.kind}
                {e.period ? `, ${e.period}` : ""}
                {e.place ? `, ${e.place}` : ""}
              </p>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="a-ach">
        <h2 id="a-ach">Achievements</h2>
        <ul className={styles.list}>
          {d.achievements.map((a) => (
            <li key={a.title}>
              <b>{a.title}</b>
              {a.date ? ` (${a.date})` : ""}
              {a.figure ? `, ${a.figure}` : ""}. {a.detail}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a-proj">
        <h2 id="a-proj">Projects and skills</h2>
        <ul className={styles.list}>
          {d.projects.map((p) => (
            <li key={p.name}>
              <b>{p.name}</b> ({p.period}): {p.summary}. Stack: {p.stack.join(", ")}.
            </li>
          ))}
          {d.skills.map((s) => (
            <li key={s.group}>
              <b>{s.group}:</b> {s.items.join("; ")}.
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a-cred">
        <h2 id="a-cred">Credentials</h2>
        <p>{d.credentials.note}</p>
        <ul className={styles.list}>
          {d.credentials.openable.map((c) => (
            <li key={c.file}>
              <a href={c.file}>{c.title}</a>
              {c.issuer ? ` (${c.issuer})` : ""}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a-policy">
        <h2 id="a-policy">How to read this record</h2>
        <ul className={styles.list}>
          {d.policy.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>
      <JsonLd data={publicationsJsonLd()} />
    </article>
  );
}
