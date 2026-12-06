import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Rich } from "@/components/Rich";
import { experience, experienceGroups } from "@/content/experience";
import { honours, projects } from "@/content/honours";
import { SITE_URL, education, links, profile, skills } from "@/content/profile";
import { manuscripts, presentations, publications } from "@/content/publications";
import type { ExperienceGroup } from "@/content/types";
import { doiUrl, formatDate, formatRange } from "@/lib/format";
import { byYear } from "@/lib/honours";
import { joinPhrases } from "@/lib/prose";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Curriculum vitae",
  description: `Curriculum vitae of ${profile.name}.`,
  alternates: { canonical: "/cv" },
};

/** "https://www.linkedin.com/in/x" -> "linkedin.com/in/x": readable on paper. */
const bare = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const groupTitle: Record<ExperienceGroup, string> = {
  research: "Research experience",
  industry: "Industry experience",
  leadership: "Leadership and early work",
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={styles.section} aria-labelledby={`cv-${id}`}>
      <h2 id={`cv-${id}`} className={styles.h2}>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** One entry: dates and place in the margin, the record in the main column. */
function Entry({ when, where, children }: { when?: string; where?: string; children: ReactNode }) {
  return (
    <li className={styles.entry}>
      <p className={styles.when}>
        {when && <span className={styles.date}>{when}</span>}
        {where && <span className={styles.where}>{where}</span>}
      </p>
      <div className={styles.what}>{children}</div>
    </li>
  );
}

export default function CvPage() {
  const contact: { label: string; value: string; href: string }[] = [
    { label: "Email", value: profile.email, href: links.email.href },
    { label: "Web", value: bare(SITE_URL), href: SITE_URL },
    { label: "Semantic Scholar", value: bare(links.semanticScholar.href), href: links.semanticScholar.href },
    { label: "GitHub", value: bare(links.github.href), href: links.github.href },
    { label: "LinkedIn", value: bare(links.linkedin.href), href: links.linkedin.href },
  ];

  return (
    <article className={`page ${styles.cv}`}>
      <header className={styles.head}>
        <p className={styles.kicker}>Curriculum vitae</p>
        <div className={styles.title}>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.field}>
            {profile.field}. {profile.location}.
          </p>
          <dl className={styles.contact}>
            {contact.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>
                  <a href={c.href}>{c.value}</a>
                </dd>
              </div>
            ))}
          </dl>
          <p className={styles.screenOnly}>
            <a className="link" href={links.cv.href} download>
              Download as PDF
            </a>
            <span className="ink-3"> A4, typeset from this page.</span>
          </p>
        </div>
      </header>

      <Section id="education" title="Education">
        <ol className={styles.list}>
          {education.map((e) => (
            <Entry key={e.institution} when={formatRange(e.period)} where={e.place}>
              <p className={styles.line}>
                <span className={styles.strong}>{e.institution}</span>
                <span className={styles.figure}>{e.result}</span>
              </p>
              <p>{e.qualification}</p>
              {e.detail && <p className={styles.quiet}>{e.detail}</p>}
            </Entry>
          ))}
          <Entry where="English">
            <p className={styles.line}>
              <span className={styles.strong}>{profile.english.test}</span>
              <span className={styles.figure}>
                {profile.english.detail} {profile.english.result}
              </span>
            </p>
          </Entry>
        </ol>
      </Section>

      <Section id="interests" title="Research interests">
        <div className={styles.entry}>
          <p className={styles.what}>
            {joinPhrases(profile.interests)}
            .
          </p>
        </div>
      </Section>

      {experienceGroups
        .filter((g) => g.id === "research")
        .map((g) => (
          <ExperienceBlock key={g.id} group={g.id} />
        ))}

      <Section id="publications" title="Publications">
        <h3 className={styles.h3}>Peer-reviewed</h3>
        <ol className={styles.list}>
          {publications.map((p) => (
            <Entry key={p.id} when={String(p.year)} where={p.kind === "journal" ? "Journal" : "Proceedings"}>
              <p className={styles.ref}>
                {p.authors.map((a, i) => (
                  <span key={a.name}>
                    {a.self ? <span className={styles.self}>{a.name}</span> : a.name}
                    {i < p.authors.length - 1 ? ", " : ". "}
                  </span>
                ))}
                <span className={styles.refTitle}>
                  <Rich>{p.title}</Rich>.
                </span>{" "}
                <cite>{p.venue}</cite>
                {p.locator ? ` ${p.locator}` : ""}.{" "}
                <a className={styles.doi} href={doiUrl(p.doi)}>
                  doi:{p.doi}
                </a>
              </p>
            </Entry>
          ))}
        </ol>
        <h3 className={styles.h3}>Under review and in progress (not yet published)</h3>
        <ol className={styles.list}>
          {manuscripts.map((m) => (
            <Entry key={m.id} where={m.status}>
              <p className={styles.ref}>
                <span className={styles.refTitle}>
                  <Rich>{m.title}</Rich>.
                </span>{" "}
                <span className={styles.quiet}>{m.role}.</span>
              </p>
            </Entry>
          ))}
        </ol>
      </Section>

      <Section id="presentations" title="Presentations">
        <ol className={styles.list}>
          {presentations.map((p) => (
            <Entry key={p.id} when={formatDate(p.date)} where={p.place}>
              <p className={styles.strong}>{p.event}</p>
              <p>
                <Rich>{p.topic}</Rich>.
              </p>
              {p.detail && <p className={styles.quiet}>{p.detail}</p>}
            </Entry>
          ))}
        </ol>
      </Section>

      <Section id="honours" title="Honours">
        <ol className={styles.list}>
          {byYear(honours).map((h) => (
            <Entry key={h.id} when={h.date ? h.date.slice(0, 4) : undefined}>
              <p className={styles.strong}>
                <Rich>{h.title}</Rich>
              </p>
              <p className={styles.quiet}>
                <Rich>{h.detail}</Rich>
              </p>
            </Entry>
          ))}
        </ol>
      </Section>

      {experienceGroups
        .filter((g) => g.id !== "research")
        .map((g) => (
          <ExperienceBlock key={g.id} group={g.id} />
        ))}

      <Section id="projects" title="Projects">
        <ol className={styles.list}>
          {projects.map((p) => (
            <Entry key={p.id} when={formatRange(p.period)}>
              <p>
                <span className={styles.strong}>{p.name}</span>. <Rich>{p.tagline}</Rich>.
              </p>
              <ul className={styles.points}>
                {p.points.map((pt) => (
                  <li key={pt}>
                    <Rich>{pt}</Rich>
                  </li>
                ))}
              </ul>
              <p className={styles.stack}>{p.stack.join(", ")}</p>
            </Entry>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <dl className={styles.list}>
          {skills.map((s) => (
            <div key={s.label} className={styles.entry}>
              <dt className={styles.when}>
                <span className={styles.where}>{s.label}</span>
              </dt>
              <dd className={styles.what}>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </article>
  );
}

function ExperienceBlock({ group }: { group: ExperienceGroup }) {
  return (
    <Section id={group} title={groupTitle[group]}>
      <ol className={styles.list}>
        {experience
          .filter((e) => e.group === group)
          .map((e) => (
            <Entry key={e.id} when={e.period ? formatRange(e.period) : undefined} where={e.place}>
              <p>
                <span className={styles.strong}>{e.org}</span>
                {e.unit && <span>, {e.unit}</span>}
              </p>
              <p className={styles.role}>{e.role}</p>
              {e.supervisor && <p className={styles.quiet}>Supervisor: {e.supervisor}</p>}
              {e.points.length > 0 && (
                <ul className={styles.points}>
                  {e.points.map((p) => (
                    <li key={p}>
                      <Rich>{p}</Rich>
                    </li>
                  ))}
                </ul>
              )}
            </Entry>
          ))}
      </ol>
    </Section>
  );
}
