import Link from "next/link";
import { DiurnalFigure } from "@/components/DiurnalFigure";
import { EducationEntry, ExperienceEntry, HonourEntry, ProjectEntry } from "@/components/Entries";
import { ManuscriptEntry, PresentationEntry, PublicationEntry } from "@/components/Publications";
import { Rich } from "@/components/Rich";
import { Entry, Group, Section } from "@/components/Section";
import { education, links, pendingProfiles, profile, skills } from "@/content/profile";
import { experience, experienceGroups } from "@/content/experience";
import { honours, projects } from "@/content/honours";
import { manuscripts, presentations, publications } from "@/content/publications";
import { research } from "@/content/research";
import { formatRange } from "@/lib/format";
import { JsonLd, publicationsJsonLd } from "@/lib/jsonld";
import styles from "./page.module.css";

export default function Home() {
  const profileLinks = [links.email, links.cv, links.linkedin, links.github, links.semanticScholar, ...pendingProfiles];

  return (
    <>
      <header className={`wrap ${styles.hero}`}>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.field}>{profile.field}</p>

        <div className={styles.statement}>
          {profile.statement.map((p, i) => (
            <p key={i} className={i === 0 ? styles.lead : undefined}>
              <Rich>{p}</Rich>
            </p>
          ))}
          <ul className={styles.profileLinks} aria-label="Contact and profiles">
            {profileLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.figure}>
          <DiurnalFigure />
        </div>

        <dl className={styles.facts}>
          <div>
            <dt>Now</dt>
            <dd>
              {profile.now.role}, {profile.now.org}
            </dd>
          </div>
          <div>
            <dt>Previously</dt>
            <dd>
              {profile.previously.role}, {profile.previously.org}
            </dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>
              B.E. Computer Science, {education[0].institution}, 2026. {education[0].result}
            </dd>
          </div>
          <div>
            <dt>English</dt>
            <dd>
              {profile.english.test} {profile.english.detail.toLowerCase()} {profile.english.result}
            </dd>
          </div>
        </dl>
      </header>

      <div className="wrap">
        <Section id="research" title="Research" note="Recovering what satellites do not observe directly.">
          <div className={styles.interests}>
            <h3 className={styles.subhead}>Interests</h3>
            <ul>
              {profile.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          {research.map((r) => (
            <Entry
              key={r.slug}
              when={
                <>
                  <span className={styles.block}>{formatRange(r.period)}</span>
                  <span className={styles.block}>{r.org}</span>
                </>
              }
            >
              <article className={styles.study}>
                <h3 className={styles.studyTitle}>
                  <Link href={`/research/${r.slug}`}>
                    <Rich>{r.title}</Rich>
                  </Link>
                </h3>
                <p>
                  <Rich>{r.summary}</Rich>
                </p>
                <p className={`meta ${styles.studyMeta}`}>
                  {r.role}
                  {r.supervisor ? `, with ${r.supervisor}` : ""}
                </p>
              </article>
            </Entry>
          ))}
        </Section>

        <Section
          id="publications"
          title="Publications"
          note={`${publications.length} peer-reviewed, ${manuscripts.length} in progress. My name is in bold.`}
        >
          <Group title="Peer-reviewed">
            {publications.map((p) => (
              <PublicationEntry key={p.id} pub={p} />
            ))}
          </Group>
          <Group title="Manuscripts in progress">
            {manuscripts.map((m) => (
              <ManuscriptEntry key={m.id} ms={m} />
            ))}
          </Group>
          <Group title="Conference presentations">
            {presentations.map((p) => (
              <PresentationEntry key={p.id} p={p} />
            ))}
          </Group>
        </Section>

        <Section id="experience" title="Experience">
          {experienceGroups.map((g) => (
            <Group key={g.id} title={g.label}>
              {experience
                .filter((e) => e.group === g.id)
                .map((e) => (
                  <ExperienceEntry key={e.id} e={e} />
                ))}
            </Group>
          ))}
        </Section>

        <Section id="education" title="Education">
          {education.map((e) => (
            <EducationEntry key={e.institution} e={e} />
          ))}
          <Entry when="English">
            <h3 className={styles.plainHead}>{profile.english.test}</h3>
            <p className={styles.result}>
              {profile.english.detail} {profile.english.result}
            </p>
          </Entry>
        </Section>

        <Section id="honours" title="Honours and awards">
          {honours.map((h) => (
            <HonourEntry key={h.id} h={h} />
          ))}
        </Section>

        <Section id="projects" title="Projects" note="Independent and team projects outside formal research roles.">
          {projects.map((p) => (
            <ProjectEntry key={p.id} p={p} />
          ))}
        </Section>

        <Section id="skills" title="Skills">
          <dl className={styles.skills}>
            {skills.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <div className={styles.contact}>
            <p>
              Email is the best way to reach me: <a href={links.email.href}>{profile.email}</a>. A full CV is available{" "}
              <Link href="/cv">as a web page</Link> and <a href={links.cv.href}>as a PDF</a>.
            </p>
          </div>
        </Section>
      </div>

      <JsonLd data={publicationsJsonLd()} />
    </>
  );
}
