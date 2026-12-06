"use client";

import { useEffect, useRef } from "react";
import type { Credential } from "@/content/types";
import styles from "./Credentials.module.css";

export const filePath = (file: string) =>
  file
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");

/**
 * In-page document viewer on a native <dialog>: focus is trapped, Esc and the
 * backdrop close it, and focus returns to the trigger. The PDF sits in an
 * <object>; browsers that cannot render it show the open and download links.
 */
export function PreviewDialog({ item, onClose }: { item: Credential | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  const href = item?.file ? filePath(item.file) : undefined;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="preview-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      {item && href && (
        <div className={styles.dialogBody}>
          <header className={styles.dialogHead}>
            <div>
              <h3 id="preview-title" className="h3">
                {item.title}
              </h3>
              {item.issuer && <p className="small ink-3">{item.issuer}</p>}
            </div>
            <div className={styles.dialogActions}>
              <a className="btn" href={href} target="_blank" rel="noopener">
                Open PDF ↗
              </a>
              <button type="button" className="btn" onClick={() => ref.current?.close()} autoFocus>
                Close
              </button>
            </div>
          </header>
          <object className={styles.frame} data={`${href}#view=FitH`} type="application/pdf" aria-label={item.title}>
            <p className="small">
              This browser cannot show the PDF inline. <a className="link" href={href}>Open or download it</a>.
            </p>
          </object>
        </div>
      )}
    </dialog>
  );
}
