"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { PlaybackContext } from "./visuals/playback";
import styles from "./Figure.module.css";

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A numbered figure: a dark plate holding an illustration, a caption set
 * like a paper's ("Fig. 2. ..."), and a pause control for animated plates.
 */
export function Figure({
  num,
  caption,
  children,
  animated = true,
  ratio = "16 / 7",
  className,
}: {
  num: number | string;
  caption: ReactNode;
  children: ReactNode;
  animated?: boolean;
  /** CSS aspect-ratio of the plate on wide screens; it is taller on phones. */
  ratio?: string;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => false);
  const id = `fig-${num}`;

  return (
    <figure className={`${styles.figure} ${className ?? ""}`} aria-labelledby={id}>
      <div className={styles.plate} style={{ "--ratio": ratio } as React.CSSProperties}>
        <PlaybackContext.Provider value={{ paused }}>{children}</PlaybackContext.Provider>
      </div>
      <figcaption className={styles.caption}>
        <p id={id} className="caption">
          <span className={styles.num}>Fig. {num}.</span> {caption}
        </p>
        {animated && !reduced ? (
          <button type="button" className={`action ${styles.toggle}`} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              {paused ? <path d="M2.5 1.5v7l6-3.5z" fill="currentColor" /> : <path d="M2.5 1.5v7M7.5 1.5v7" stroke="currentColor" strokeWidth="1.6" />}
            </svg>
            {paused ? "Play" : "Pause"}
          </button>
        ) : null}
      </figcaption>
    </figure>
  );
}
