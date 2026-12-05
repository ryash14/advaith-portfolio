import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Props = {
  id: string;
  title: string;
  /** One short line under the title, in the margin column. */
  note?: ReactNode;
  children: ReactNode;
};

/** Page section: title in a sticky margin column on wide screens, content beside it. */
export function Section({ id, title, note, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
      <div className={styles.head}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        {note && <p className={`meta ${styles.note}`}>{note}</p>}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

/** A dated entry: date in its own column, content beside it. */
export function Entry({ when, children, id }: { when?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <div className={styles.entry} id={id}>
      <div className={`meta ${styles.when}`}>{when}</div>
      <div className={styles.what}>{children}</div>
    </div>
  );
}

/** A labelled group of entries inside a section (e.g. Research / Industry). */
export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.group}>
      <h3 className={styles.groupTitle}>{title}</h3>
      {children}
    </div>
  );
}
