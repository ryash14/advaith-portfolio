import Link from "next/link";
import { links, profile } from "@/content/profile";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <p>
        {profile.name}
        <span className={styles.sep}>{profile.field}</span>
      </p>
      <nav aria-label="Footer" className={styles.links}>
        <Link href="/#research">Research</Link>
        <Link href="/#publications">Publications</Link>
        <Link href="/cv">CV</Link>
        <a href={links.linkedin.href}>LinkedIn</a>
        <a href={links.github.href}>GitHub</a>
      </nav>
    </footer>
  );
}
