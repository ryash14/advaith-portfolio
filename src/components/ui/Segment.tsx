"use client";

import type { ComponentType } from "react";
import RubberSegmentJs from "./RubberSegment";

type Item = { value: string; label: string };
type Props = {
  items: Item[];
  value: string;
  onChange: (v: string) => void;
  label: string;
  size?: "sm" | "md" | "lg";
};

const Rubber = RubberSegmentJs as unknown as ComponentType<Record<string, unknown>>;

/** The React Bits rubber segmented control, themed from the site tokens (follows light and dark). */
export function Segment({ items, value, onChange, label, size = "md" }: Props) {
  return (
    <Rubber
      items={items}
      value={value}
      onChange={onChange}
      aria-label={label}
      size={size}
      radius={999}
      inset={4}
      equalSlots={false}
      trackColor="var(--paper-2)"
      thumbColor="var(--paper)"
      textColor="var(--ink-2)"
      activeTextColor="var(--ink)"
    />
  );
}
