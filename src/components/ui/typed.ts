import type { ComponentType } from "react";
import LatticeLoaderJs from "./LatticeLoader";
import ThoughtLineJs from "./ThoughtLine";

/** The React Bits sources are plain JS; these give them loose prop types. */
type Loose = ComponentType<Record<string, unknown>>;
export const LatticeLoader = LatticeLoaderJs as unknown as Loose;
export const ThoughtLine = ThoughtLineJs as unknown as Loose;
