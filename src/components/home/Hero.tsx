import { education, links, profile } from "@/content/profile";
import { CopyButton } from "../CopyButton";
import { Rich } from "../Rich";
import styles from "./Hero.module.css";

const degree = education[0];

/**
 * Opening: the name, a broad statement of purpose and three concise profile facts.
 */
export function Hero() {
  return (
    <section className={`page ${styles.hero}`} aria-labelledby="hero-name">
      <div className="grid">
        <p className={`g-margin label ${styles.kicker}`}>{profile.field}</p>
        <div className={`g-wide ${styles.intro}`}>
          <h1 id="hero-name" className={`display ${styles.name}`}>
            {profile.name}
          </h1>
          <p className={`lede ${styles.headline}`}>
            <Rich>{profile.headline}</Rich>
          </p>

          <ul className={styles.links} aria-label="Links">
            <li>
              <a className={`link ${styles.primary}`} href={links.cv.href}>
                Curriculum vitae<span className="ink-3"> (PDF)</span>
              </a>
            </li>
            <li className={styles.email}>
              <a className="link" href={links.email.href}>
                {profile.email}
              </a>
              <CopyButton text={profile.email} label="Copy" copiedLabel="Copied" />
            </li>
            <li>
              <a className="link ext" href={links.semanticScholar.href}>
                Semantic Scholar
              </a>
            </li>
            <li>
              <a className="link ext" href={links.github.href}>
                GitHub
              </a>
            </li>
            <li>
              <a className="link ext" href={links.linkedin.href}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <dl className={styles.front}>
        <div>
          <dt className="label">Currently</dt>
          <dd>{profile.now.role}, {profile.now.org}</dd>
        </div>
        <div>
          <dt className="label">Education</dt>
          <dd>B.E. Computer Science · <span className="lining">{degree.result}</span></dd>
        </div>
        <div>
          <dt className="label">English</dt>
          <dd>{profile.english.test} <span className="lining">{profile.english.result}</span></dd>
        </div>
      </dl>
    </section>
  );
}
