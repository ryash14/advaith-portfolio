import type { ReactNode } from "react";

/** Section heading: a plain, confident title with an optional one-sentence intro. */
export function SectionHead({
  id,
  title,
  intro,
}: {
  /** Retained for call-site compatibility; sections are no longer numbered. */
  num?: string;
  id: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <header className="section-head">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}
