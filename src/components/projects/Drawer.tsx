"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Projects.module.css";

/**
 * Side drawer on a native <dialog>: focus trap, Esc and backdrop close it.
 * Slides from the right on wide screens and up from the bottom on phones.
 */
export function Drawer({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.drawer}
      aria-labelledby="drawer-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      <div className={styles.drawerBody}>
        <header className={styles.drawerHead}>
          <h3 id="drawer-title" className="h3">
            {title}
          </h3>
          <button type="button" className="btn" onClick={() => ref.current?.close()} autoFocus>
            Close
          </button>
        </header>
        <div className={styles.drawerContent}>{children}</div>
      </div>
    </dialog>
  );
}
