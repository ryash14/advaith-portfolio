"use client";

import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import SpotlightCard from "./SpotlightCard";

const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
};
const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** SpotlightCard tuned to the site: follows the theme, our radius, padding and tokens. */
export function Spot({
  children,
  className,
  style,
  padding = "1.25rem",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  padding?: string;
}) {
  const t = useSyncExternalStore(subscribe, theme, () => "light");
  return (
    <SpotlightCard
      theme={t}
      spotlightColor={undefined}
      className={className}
      intensity={0.14}
      spotlightSize={260}
      borderGlow={0.7}
      style={{ padding, borderRadius: "1.25rem", "--spotlight-card-surface": "var(--paper)", ...style }}
    >
      {children}
    </SpotlightCard>
  );
}
