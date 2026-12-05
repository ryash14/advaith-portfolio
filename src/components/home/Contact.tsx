import { links, profile } from "@/content/profile";
import { CopyButton } from "../CopyButton";
import { LiveClock } from "../LiveClock";
import { SectionHead } from "../SectionHead";
import styles from "./Contact.module.css";

/** "UTC+5:30" for the profile's time zone, so readers abroad can work out the hour. */
const offset = (
  new Intl.DateTimeFormat("en-GB", { timeZone: profile.city.timeZone, timeZoneName: "shortOffset" })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName")?.value ?? ""
).replace("GMT", "UTC");

/**
 * 7 Contact: one sentence with the address in it, then the plain links.
 * The margin keeps the place and the local time.
 */
export function Contact() {
  return (
    <section id="contact" className="page section" aria-labelledby="contact-title">
      <SectionHead num="6" id="contact-title" title="Contact" />

      <div className={`grid ${styles.body}`}>
        <div className={`g-margin ${styles.margin}`}>
          <p className="label">{profile.location}</p>
          <p className="meta">
            <LiveClock timeZone={profile.city.timeZone} /> IST
          </p>
          <p className="meta">{offset}</p>
        </div>

        <div className={`g-wide ${styles.main}`}>
          <p className={styles.sentence}>
            For thoughtful conversations about technology, research, or collaboration, write to me at{" "}
            <a className={`link ${styles.email}`} href={links.email.href}>
              {profile.email}
            </a>
            .
          </p>

          <ul className={styles.links} aria-label="Contact links">
            <li>
              <CopyButton text={profile.email} label="Copy email" copiedLabel="Copied" />
            </li>
            <li>
              <a className={`link ${styles.primary}`} href={links.cv.href}>
                Curriculum vitae<span className="ink-3"> (PDF)</span>
              </a>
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
    </section>
  );
}
