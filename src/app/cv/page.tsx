import type { Metadata } from "next";
import { Rich } from "@/components/Rich";
import { education, links, profile, skills } from "@/content/profile";
import { experience, experienceGroups } from "@/content/experience";
import { honours, projects } from "@/content/honours";
import { manuscripts, presentations, publications } from "@/content/publications";
import { doiUrl, formatDate, formatRange } from "@/lib/format";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Curriculum vitae",
  description: `Curriculum vitae of ${profile.name}.`,
  alternates: { canonical: "/cv" },
};

function Row({ when, children }: { when?: string; children: React.ReactNode }) {
  return (
    <div className={styles.row}>
      <div className={styles.when}>{when}</div>
      <div className={styles.what}>{children}</div>
    </div>
  );
}

export default function CvPage() {
  return (
    <div className={`container ${styles.cv}`}>
      <header className={styles.head}>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.contact}>
          {profile.field}. {profile.location}.{" "}
          <a href={links.email.href}>{profile.email}</a>
        </p>
        <p className={`${styles.contact} ${styles.screenOnly}`}>
          <a className="btn btn-primary" href={links.cv.href} download>
            Download PDF
          </a>
        </p>
      </header>

      <section className={styles.block} aria-labelledby="cv-edu">
        <h2 id="cv-edu">Education</h2>
        {education.map((e) => (
          <Row key={e.institution} when={formatRange(e.period)}>
            <strong>{e.institution}</strong>, {e.place}. {e.qualification}. {e.result}.
          </Row>
        ))}
        <Row when="English">
          {profile.english.test}: {profile.english.detail.toLowerCase()} {profile.english.result}.
        </Row>
      </section>

      <section className={styles.block} aria-labelledby="cv-int">
        <h2 id="cv-int">Research interests</h2>
        <p className={styles.para}>{profile.interests.join("; ")}.</p>
      </section>

      <section className={styles.block} aria-labelledby="cv-pub">
        <h2 id="cv-pub">Publications</h2>
        <h3>Peer-reviewed</h3>
        <ol className={styles.refs}>
          {publications.map((p) => (
            <li key={p.id}>
              {p.authors.map((a, i) => (
                <span key={a.name}>
                  {a.self ? <strong>{a.name}</strong> : a.name}
                  {i < p.authors.length - 1 ? ", " : ""}
                </span>
              ))}
              . {p.year}. <Rich>{p.title}</Rich>. <cite>{p.venue}</cite>
              {p.locator ? ` ${p.locator}` : ""}. <a href={doiUrl(p.doi)}>doi:{p.doi}</a>
            </li>
          ))}
        </ol>
        <h3>Manuscripts in progress</h3>
        <ol className={styles.refs}>
          {manuscripts.map((m) => (
            <li key={m.id}>
              <Rich>{m.title}</Rich>. {m.role}
              {m.status ? `. ${m.status}` : ""}.
            </li>
          ))}
        </ol>
        <h3>Presentations</h3>
        {presentations.map((p) => (
          <Row key={p.id} when={formatDate(p.date)}>
            {p.event}, {p.place}. <Rich>{p.topic}</Rich>.
          </Row>
        ))}
      </section>

      <section className={`${styles.block} ${styles.newPage}`} aria-labelledby="cv-exp">
        <h2 id="cv-exp">Experience</h2>
        {experienceGroups.map((g) => (
          <div key={g.id}>
            <h3>{g.label}</h3>
            {experience
              .filter((e) => e.group === g.id)
              .map((e) => (
                <Row key={e.id} when={e.period ? formatRange(e.period) : undefined}>
                  <strong>{e.org}</strong>
                  {e.place ? `, ${e.place}` : ""}. <em>{e.role}</em>.
                  {e.supervisor ? ` Supervisor: ${e.supervisor}.` : ""}
                  {e.points.length > 0 && (
                    <ul className={styles.points}>
                      {e.points.map((p) => (
                        <li key={p}>
                          <Rich>{p}</Rich>
                        </li>
                      ))}
                    </ul>
                  )}
                </Row>
              ))}
          </div>
        ))}
      </section>

      <section className={styles.block} aria-labelledby="cv-hon">
        <h2 id="cv-hon">Honours and awards</h2>
        {honours.map((h) => (
          <Row key={h.id} when={h.date ? formatDate(h.date) : undefined}>
            <strong>{h.title}</strong>. <Rich>{h.detail}</Rich>
          </Row>
        ))}
      </section>

      <section className={styles.block} aria-labelledby="cv-proj">
        <h2 id="cv-proj">Projects</h2>
        {projects.map((p) => (
          <Row key={p.id} when={formatRange(p.period)}>
            <strong>{p.name}</strong>: {p.tagline}. {p.points.join(" ")}
          </Row>
        ))}
      </section>

      <section className={styles.block} aria-labelledby="cv-skills">
        <h2 id="cv-skills">Skills</h2>
        {skills.map((s) => (
          <Row key={s.label} when={s.label}>
            {s.items.join(", ")}
          </Row>
        ))}
      </section>
    </div>
  );
}
