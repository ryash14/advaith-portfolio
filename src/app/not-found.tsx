import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { AskLink } from "@/components/AskLink";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const places = [
  { href: "/#experience", title: "Experience", note: "Internships, research and leadership" },
  { href: "/#honours", title: "Achievements", note: "Competitions and recognition" },
  { href: "/#publications", title: "Publications", note: "Published papers and manuscripts" },
  { href: "/cv", title: "Curriculum vitae", note: "Printable, with a PDF" },
  { href: "/agents", title: "Agent guide", note: "The whole record as plain text" },
];

/** A lost-signal page: a satellite that has dropped off its track, with the useful routes back. */
export default function NotFound() {
  return (
    <section className={`page ${styles.page}`} aria-labelledby="nf-title">
      <div className={styles.stage} aria-hidden>
        <svg viewBox="0 0 320 320" className={styles.orbit}>
          <circle cx="160" cy="160" r="46" className={styles.earth} />
          <g transform="rotate(-24 160 160)">
            <ellipse cx="160" cy="160" rx="128" ry="52" className={styles.track} />
            <g className={styles.sat}>
              <rect x="-7" y="-4" width="14" height="8" rx="2" />
              <path d="M-7 0h-9M7 0h9M-16-5v10M16-5v10" />
            </g>
          </g>
        </svg>
        <span className={styles.code}>404</span>
      </div>

      <div className={styles.copy}>
        <p className="label">Signal lost</p>
        <h1 id="nf-title" className={styles.title}>
          There is nothing at this address.
        </h1>
        <p className={styles.note}>The link may be out of date or mistyped. These are the places worth going instead.</p>

        <ul className={styles.places} aria-label="Where to go">
          {places.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className={styles.place}>
                <span>
                  <b>{p.title}</b>
                  <small>{p.note}</small>
                </span>
                <Icon name="external" size={14} />
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Back to the home page
          </Link>
          <AskLink className={styles.secondary}>Ask the assistant</AskLink>
        </div>
      </div>
    </section>
  );
}
