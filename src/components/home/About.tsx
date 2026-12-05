import { education, profile, skills } from "@/content/profile";
import { projects } from "@/content/honours";
import { formatRange } from "@/lib/format";
import { Rich } from "../Rich";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <header className="section-head">
        <p className="section-label">About</p>
        <h2 id="about-title" className="section-title">
          Computer scientist by training, Earth observer by choice
        </h2>
      </header>

      <div className={styles.top}>
        <div className={styles.bio}>
          {profile.about.map((p) => (
            <p key={p}>
              <Rich>{p}</Rich>
            </p>
          ))}
          <h3 className={styles.subhead}>Research interests</h3>
          <ul className={styles.interests}>
            {profile.interests.map((i) => (
              <li key={i} className="pill">
                {i}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.edu}>
          <h3 className={styles.subhead}>Education</h3>
          <ul className={styles.eduGrid}>
            {education.map((e) => (
              <li key={e.institution} className={`card ${styles.eduCard}`}>
                <span className={styles.eduResult}>{e.result}</span>
                <span className={styles.eduName}>{e.institution}</span>
                <span className={styles.eduQual}>{e.qualification}</span>
                <span className={`${styles.eduYears} tabular`}>{formatRange(e.period)}</span>
              </li>
            ))}
            <li className={`card ${styles.eduCard}`}>
              <span className={styles.eduResult}>{profile.english.result}</span>
              <span className={styles.eduName}>{profile.english.test}</span>
              <span className={styles.eduQual}>{profile.english.detail}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.lower}>
        <div>
          <h3 className={styles.subhead}>Projects</h3>
          <ul className={styles.projects}>
            {projects.map((p) => (
              <li key={p.id} className={`card ${styles.project}`}>
                <div className={styles.projectHead}>
                  <span className={styles.projectName}>{p.name}</span>
                  <span className={`${styles.eduYears} tabular`}>{formatRange(p.period)}</span>
                </div>
                <p className={styles.projectTag}>{p.tagline}</p>
                <p className={styles.projectText}>
                  <Rich>{p.points[0]}</Rich>
                </p>
                <p className={styles.stack}>{p.stack.slice(0, 4).join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={styles.subhead}>Skills</h3>
          <dl className={styles.skills}>
            {skills.map((s) => (
              <div key={s.label} className={styles.skillGroup}>
                <dt>{s.label}</dt>
                <dd>
                  <ul>
                    {s.items.map((i) => (
                      <li key={i} className="pill">
                        {i}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
