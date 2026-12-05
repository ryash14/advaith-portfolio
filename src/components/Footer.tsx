import { profile } from "@/content/profile";
import styles from "./Footer.module.css";

const updated = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

/**
 * One quiet line. The links already live in the opening and in Contact,
 * so the footer only signs the page: name, build date and colophon.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={`page ${styles.footer}`}>
      <div className={`grid ${styles.grid}`}>
        <p className={`g-margin meta ${styles.copy}`}>© {year}</p>
        <p className={`g-wide small ink-3 ${styles.body}`}>
          <span className={styles.name}>{profile.name}.</span> Last updated {updated}. Set in Source Serif 4 and
          IBM&nbsp;Plex&nbsp;Mono; the figures are drawn live and are schematic, not data.
        </p>
      </div>
    </footer>
  );
}
