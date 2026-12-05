import { education, links, profile } from "@/content/profile";
import { CopyButton } from "../CopyButton";
import { Rich } from "../Rich";
import styles from "./Hero.module.css";

const [lat, lon] = profile.city.location;
const coords = `${lat.toFixed(3)}° N  ${lon.toFixed(3)}° E`;
const degree = education[0];

/**
 * Opening: the name, one sentence of substance, and front matter set like a
 * paper's title page (role, affiliation, degree and place; the local time is kept for Contact).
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
          <p className={styles.note}>
            <Rich>{profile.headlineNote}</Rich>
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
        <div className="grid">
          <dt className="g-margin label">Currently</dt>
          <dd className="g-main">
            {profile.now.role}, {profile.now.org}
          </dd>
        </div>
        <div className="grid">
          <dt className="g-margin label">Previously</dt>
          <dd className="g-main">
            {profile.previously.role.split(",")[0]}, {profile.previously.org}
          </dd>
        </div>
        <div className="grid">
          <dt className="g-margin label">Degree</dt>
          <dd className="g-main">
            B.E. Computer Science, {degree.institution.replace(/ (?=\S+$)/, "\u00a0")}{" "}
            <span className={`ink-3 lining nowrap ${styles.result}`}>
              <span aria-hidden="true">· </span>
              {degree.result}
            </span>
          </dd>
        </div>
        <div className="grid">
          <dt className="g-margin label">English</dt>
          <dd className="g-main">
            {profile.english.test} <span className="lining">{profile.english.result}</span>{" "}
            <span className="ink-3">{profile.english.detail.toLowerCase()}</span>
          </dd>
        </div>
        <div className="grid">
          <dt className="g-margin label">Based in</dt>
          <dd className={`g-main ${styles.place}`}>
            <span>{profile.location}</span>
            <span className="meta">{coords}</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
