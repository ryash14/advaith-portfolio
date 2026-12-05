import { Fragment, type ReactNode } from "react";

/** Renders CO₂ / NO₂ / R² with real <sub>/<sup>, so glyphs come from the text face. */
function chem(text: string, keyBase: string): ReactNode[] {
  return text.split(/([₂²])/).map((part, i) =>
    part === "₂" ? (
      <sub key={`${keyBase}-${i}`}>2</sub>
    ) : part === "²" ? (
      <sup key={`${keyBase}-${i}`}>2</sup>
    ) : (
      <Fragment key={`${keyBase}-${i}`}>{part}</Fragment>
    ),
  );
}

/**
 * Rich text for content strings:
 * - [[phrase]] becomes a highlighted <mark>
 * - Unicode subscripts/superscripts become <sub>/<sup>
 */
export function Rich({ children }: { children: string }) {
  const parts = children.split(/\[\[(.+?)\]\]/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="hl">
            {chem(part, `m${i}`)}
          </mark>
        ) : (
          <Fragment key={i}>{chem(part, `t${i}`)}</Fragment>
        ),
      )}
    </>
  );
}

/** Strip highlight markers for plain-text contexts. */
export const unmark = (s: string) => s.replace(/\[\[(.+?)\]\]/g, "$1");
