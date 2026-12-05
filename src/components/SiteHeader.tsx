import Link from "next/link";
import { profile } from "@/content/profile";
import styles from "./SiteHeader.module.css";

const nav = [
  { href: "/#research", label: "Research" },
  { href: "/#publications", label: "Publications" },
  { href: "/#experience", label: "Experience" },
  { href: "/cv", label: "CV" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <Link href="/" className={styles.name} aria-label={`${profile.name}, home`}>
          {profile.citationName}
        </Link>
        <nav aria-label="Main">
          <ul className={styles.nav}>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
