import { projects } from "@/content/honours";
import { profile, skills } from "@/content/profile";
import { formatRange, isoDate } from "@/lib/format";
import { joinPhrases } from "@/lib/prose";
import { Rich } from "../Rich";
import { SectionHead } from "../SectionHead";
import styles from "./ProjectsSkills.module.css";

const interests = joinPhrases(profile.interests);

/**
 * 6 Projects and skills: project rows (period in the margin; name, one line,
 * stack in mono), then interests and skills as a definition list with the
 * group in the margin and the values as comma-separated prose.
 */
export function ProjectsSkills() {
  return (
    <section id="projects" className="page section" aria-labelledby="projects-title">
      <SectionHead num="6" id="projects-title" title="Projects and skills" />

      <div className="grid">
        <h3 className={`g-main label ${styles.sub}`} id="projects-list">
          Projects
        </h3>
      </div>
      <ul className={`rows ${styles.list}`} aria-labelledby="projects-list">
        {projects.map((p) => (
          <li key={p.id} className={`grid ${styles.row}`}>
            <p className={`g-margin meta ${styles.when}`}>
              <time dateTime={isoDate(p.period.start)}>{formatRange(p.period)}</time>
            </p>
            <div className={`g-main ${styles.main}`}>
              <h4 className="h3">
                {p.url ? (
                  <a className="link ext" href={p.url}>
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </h4>
              <p className={styles.tagline}>
                <Rich>{p.tagline}</Rich>
              </p>
              <p className={`meta ${styles.stack}`}>
                <span className="visually-hidden">Built with: </span>
                {p.stack.join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className={`grid ${styles.skillsHead}`}>
        <h3 className={`g-main label ${styles.sub}`} id="skills-list">
          Interests and skills
        </h3>
      </div>
      <dl className={`rows ${styles.list} ${styles.skills}`} aria-labelledby="skills-list">
        <div className={`grid ${styles.def}`}>
          <dt className="g-margin label">Research interests</dt>
          <dd className="g-main">{interests}.</dd>
        </div>
        {skills.map((s) => (
          <div key={s.label} className={`grid ${styles.def}`}>
            <dt className="g-margin label">{s.label}</dt>
            <dd className="g-main">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
