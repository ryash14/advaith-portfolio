import type { Research } from "@/content/types";
import { Figure } from "../Figure";
import { Co2Visual } from "../visuals/Co2Visual";
import { MaritimeVisual } from "../visuals/MaritimeVisual";
import { No2Visual } from "../visuals/No2Visual";

const visuals = { co2: Co2Visual, no2: No2Visual, maritime: MaritimeVisual };

/**
 * The numbered figure for a research note, shared by the home entry and the
 * note itself so both show the same plate, number and caption.
 *
 * A shared-element view transition between the two was tried and left out:
 * React only pairs elements that are inside the viewport when the navigation
 * commits, and Next restores scroll after that, so the morph fired for some
 * entries and scroll positions and not others.
 */
export function ResearchFigure({
  research: r,
  num,
  className,
}: {
  research: Pick<Research, "visual" | "figure">;
  num: number;
  className?: string;
}) {
  const Visual = visuals[r.visual];
  return (
    <Figure num={num} caption={r.figure} className={className}>
      <Visual />
    </Figure>
  );
}
