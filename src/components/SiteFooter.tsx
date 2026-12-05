import { links, pendingProfiles, profile } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const profiles = [links.email, links.linkedin, links.github, links.semanticScholar, ...pendingProfiles];
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.name}>{profile.name}</p>
        <ul className={styles.links}>
          {profiles.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{profile.location}</p>
      </div>
    </footer>
  );
}
