"use client";

import { useEffect, useRef, useState } from "react";
import { facts } from "@/content/facts";
import { links } from "@/content/profile";
import { roll, useFacts } from "@/lib/factsStore";
import { Icon } from "../Icon";
import { Rich } from "../Rich";
import styles from "./Hero.module.css";

/** Contact opens the shared contact panel; Surprise me opens a fact right here. */
export function HeroActions() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const { current, seen } = useFacts();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.actions} ref={wrap}>
      <button type="button" className={`${styles.primary}`} onClick={() => window.dispatchEvent(new CustomEvent("contact:open"))}>
        <Icon name="send" /> Contact
      </button>
      <button
        type="button"
        className={`${styles.secondary}`}
        aria-expanded={open}
        aria-controls="fact-pop"
        onClick={() => {
          if (!open) roll();
          setOpen((o) => !o);
        }}
      >
        <Icon name="dice" /> Surprise me
      </button>
      <a className={`${styles.secondary}`} href={links.cv.href}>
        <Icon name="file" /> CV (PDF)
      </a>

      {open && (
        <div id="fact-pop" className={styles.pop} role="dialog" aria-label="A fact about me">
          <div className={styles.popHead}>
            <span>
              <Icon name="dice" size={14} /> Fun fact
            </span>
            <button type="button" className={styles.popClose} onClick={() => setOpen(false)} aria-label="Close">
              <Icon name="close" size={14} />
            </button>
          </div>
          <p key={current} className={styles.popFact}>
            <Rich>{facts[current]}</Rich>
          </p>
          <div className={styles.popFoot}>
            <span role="status">
              {seen.length} of {facts.length} found
            </span>
            <button type="button" className={styles.popRoll} onClick={roll}>
              <Icon name="roll" size={14} /> Roll again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
