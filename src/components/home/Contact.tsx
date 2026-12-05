import { links, profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon, ScholarIcon } from "../Icons";
import { LiveClock } from "../LiveClock";
import { CopyEmail } from "./CopyEmail";
import { Globe } from "./Globe";
import styles from "./Contact.module.css";

const NEW_DELHI: [number, number][] = [[28.6139, 77.209]];

export function Contact() {
  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <div className={`card ${styles.card}`}>
        <div className={styles.text}>
          <p className="section-label">Contact</p>
          <h2 id="contact-title" className={styles.title}>
            Happy to talk about research, graduate study or anything satellites.
          </h2>
          <p className={styles.lede}>Email is the quickest way to reach me. I usually reply within a day.</p>
          <div className={styles.actions}>
            <CopyEmail email={profile.email} />
            <a className="btn" href={links.cv.href}>
              Download CV
            </a>
          </div>
          <div className={styles.socials}>
            <a className="icon-btn" href={links.linkedin.href} aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a className="icon-btn" href={links.github.href} aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a className="icon-btn" href={links.semanticScholar.href} aria-label="Semantic Scholar">
              <ScholarIcon />
            </a>
          </div>
        </div>
        <div className={styles.globe}>
          <Globe location={profile.city.location} others={NEW_DELHI} />
          <p className={styles.place}>
            <span className={styles.dot} aria-hidden />
            {profile.city.name}, India <LiveClock timeZone={profile.city.timeZone} className="tabular" /> IST
          </p>
        </div>
      </div>
    </section>
  );
}
