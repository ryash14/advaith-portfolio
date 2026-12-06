import Link from "next/link";
import { links, profile } from "@/content/profile";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

/** One quiet row: name and year on the left, three plain links on the right. */
export function Footer() {
  return (
    <footer className={`page ${styles.footer}`}>
      <p className={styles.copy}>
        © {year} {profile.name}
      </p>
      <ul className={styles.links}>
        <li>
          <a href={links.email.href}>Email</a>
        </li>
        <li>
          <a href={links.linkedin.href}>LinkedIn</a>
        </li>
        <li>
          <a href={links.github.href}>GitHub</a>
        </li>
        <li>
          <Link href="/agents">For AI agents</Link>
        </li>
      </ul>
    </footer>
  );
}
