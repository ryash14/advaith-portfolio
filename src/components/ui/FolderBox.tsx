"use client";

import { useSyncExternalStore, type ComponentType } from "react";
import FolderJs from "./Folder";

const Folder = FolderJs as unknown as ComponentType<Record<string, unknown>>;

const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
};
const isDark = () => document.documentElement.dataset.theme === "dark";

export type Doc = { key: string; src: string; alt: string };

/** The React Bits folder, filled with document thumbnails; picking a page reports its index. */
export function FolderBox({ docs, label, onPick, size = 0.9 }: { docs: Doc[]; label: string; onPick: (i: number) => void; size?: number }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  return (
    <Folder
      label={label}
      size={size}
      color={dark ? "#3a3a3a" : "#1d4ed8"}
      paperColor="#ffffff"
      theme={dark ? "dark" : "light"}
      tabPosition="left"
      intro={false}
      zoomOnClick={false}
      draggable={false}
      onItemClick={(_: unknown, i: number) => onPick(i)}
      items={docs.map((d) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={d.key} src={d.src} alt={d.alt} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} draggable={false} />
      ))}
    />
  );
}
