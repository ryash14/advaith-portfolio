import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={`page ${styles.page}`} aria-labelledby="nf-title">
      <div className="grid">
        <p className={`g-margin ${styles.margin}`}>
          <span className="meta">404</span>
          <span className="label">Not found</span>
        </p>
        <div className={`g-main ${styles.main}`}>
          <h1 id="nf-title" className="display">
            There is no page at this address.
          </h1>
          <p className={styles.note}>
            The link may be out of date or mistyped. The research, publications and contact details are all on the{" "}
            <Link className="link" href="/">
              home page
            </Link>
            .
          </p>
          <ul className={styles.links} aria-label="Where to go">
            <li>
              <Link className="link" href="/#research">
                Research
              </Link>
            </li>
            <li>
              <Link className="link" href="/#publications">
                Publications
              </Link>
            </li>
            <li>
              <Link className="link" href="/cv">
                Curriculum vitae
              </Link>
            </li>
            <li>
              <Link className="link" href="/#contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
