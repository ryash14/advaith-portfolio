import type { ReactNode } from "react";

/**
 * Section heading set like a paper: numeral and small-caps title in the
 * margin column, a hairline across the rest, optional one-sentence intro.
 */
export function SectionHead({
  num,
  id,
  title,
  intro,
}: {
  num: string;
  id: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <header className="grid section-head">
      <div className="g-margin">
        <span className="section-num" aria-hidden>
          {num}
        </span>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </div>
      {intro ? <p className="g-main section-intro">{intro}</p> : <span className="g-wide section-rule" aria-hidden />}
    </header>
  );
}
