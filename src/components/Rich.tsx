import { Fragment } from "react";

/**
 * Renders Unicode chemistry/maths shorthand (CO₂, NO₂, R²) with real <sub>/<sup>
 * elements, so the glyphs come from the text face instead of a fallback font.
 */
export function Rich({ children }: { children: string }) {
  const parts = children.split(/([₂²])/);
  if (parts.length === 1) return <>{children}</>;
  return (
    <>
      {parts.map((part, i) =>
        part === "₂" ? (
          <sub key={i}>2</sub>
        ) : part === "²" ? (
          <sup key={i}>2</sup>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
