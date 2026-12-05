import { links, pendingProfiles, profile } from "@/content/profile";
import { DocIcon, GitHubIcon, LinkedInIcon, MailIcon, ScholarIcon } from "../Icons";
import { LiveClock } from "../LiveClock";
import { Rich } from "../Rich";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-name">
      <div className={styles.intro}>
        <p className={`rise ${styles.status}`} style={{ "--i": 0 } as React.CSSProperties}>
          <span className={styles.pulse} aria-hidden />
          {profile.status}
        </p>

        <h1 id="hero-name" className={`rise ${styles.name}`} style={{ "--i": 1 } as React.CSSProperties}>
          {profile.name}
        </h1>

        <p className={`rise ${styles.headline}`} style={{ "--i": 2 } as React.CSSProperties}>
          <Rich>{profile.headline}</Rich>
        </p>

        <p className={`rise ${styles.note}`} style={{ "--i": 3 } as React.CSSProperties}>
          <Rich>{profile.headlineNote}</Rich>
        </p>

        <div className={`rise ${styles.ctas}`} style={{ "--i": 4 } as React.CSSProperties}>
          <a className="btn btn-primary" href={links.cv.href}>
            <DocIcon width={16} height={16} /> Download CV
          </a>
          <a className="btn" href={links.email.href}>
            <MailIcon width={16} height={16} /> Email me
          </a>
          <span className={styles.socials}>
            <a className="icon-btn" href={links.linkedin.href} aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a className="icon-btn" href={links.github.href} aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a className="icon-btn" href={links.semanticScholar.href} aria-label="Semantic Scholar">
              <ScholarIcon />
            </a>
            {pendingProfiles.map((p) => (
              <a key={p.href} className="btn" href={p.href}>
                {p.label}
              </a>
            ))}
          </span>
        </div>
      </div>

      <aside className={`rise ${styles.widgets}`} style={{ "--i": 3 } as React.CSSProperties} aria-label="At a glance">
        <div className={`card ${styles.now}`}>
          <div className={styles.nowRow}>
            <span className={styles.widgetLabel}>Now</span>
            <span className={styles.clock}>
              {profile.city.name} <LiveClock timeZone={profile.city.timeZone} className="tabular" />
            </span>
          </div>
          <p className={styles.nowRole}>{profile.now.role}</p>
          <p className={styles.nowOrg}>{profile.now.org}</p>
          <div className={styles.prev}>
            <span className={styles.widgetLabel}>Previously</span>
            <p>{profile.previously.org}</p>
          </div>
        </div>

        <dl className={styles.facts}>
          {profile.facts.map((f) => (
            <div key={f.label} className={`card ${styles.fact}`}>
              <dt className="visually-hidden">{f.label}</dt>
              <dd className={styles.factValue}>{f.value}</dd>
              <dd className={styles.factLabel} aria-hidden>
                {f.label}
              </dd>
            </div>
          ))}
        </dl>
      </aside>

      <div className={`rise ${styles.with}`} style={{ "--i": 5 } as React.CSSProperties}>
        <span className={styles.withLabel}>Research with</span>
        <ul className={styles.orgs}>
          {profile.affiliations.map((a) => (
            <li key={a.name}>
              <span className={styles.orgName}>{a.name}</span>
              <span className={styles.orgDetail}>{a.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
