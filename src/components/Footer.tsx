import Link from "next/link";
import { links, profile } from "@/content/profile";
import styles from "./Footer.module.css";

const updated = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={`page ${styles.footer}`}>
      <div className={`grid ${styles.grid}`}>
        <p className={`g-margin meta ${styles.copy}`}>© {year}</p>
        <div className={`g-main ${styles.body}`}>
          <p className="small">
            {profile.name}. <span className="ink-3">Last updated {updated}.</span>
          </p>
          <p className={`small ink-3 ${styles.colophon}`}>
            Set in Source Serif 4 and IBM Plex Mono. Research illustrations are drawn live in the browser and are schematic, not data.
          </p>
          <nav aria-label="Footer" className={styles.links}>
            <Link href="/cv">Curriculum vitae</Link>
            <a href={links.email.href}>Email</a>
            <a href={links.semanticScholar.href} className="ext">
              Semantic Scholar
            </a>
            <a href={links.github.href} className="ext">
              GitHub
            </a>
            <a href={links.linkedin.href} className="ext">
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
