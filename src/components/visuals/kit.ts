/*
 * The shared drawing kit for the figure plates: one ink, one accent, one
 * typeface for annotations, hairlines snapped to the pixel grid. Every figure
 * draws with these and nothing else, so the three read as one set.
 */

import { clamp, lerp } from "./useCanvas";

export type RGB = readonly [number, number, number];

/** Plate ink (warm off-white) and the "infrared" accent, brightened for dark plates. */
export const INK: RGB = [236, 234, 228];
export const ACCENT: RGB = [240, 125, 94];

export const rgba = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

/** Ink at the opacities the figures use; built once, not per frame. */
export const ink = {
  label: rgba(INK, 0.7),
  strong: rgba(INK, 0.88),
  mid: rgba(INK, 0.5),
  faint: rgba(INK, 0.28),
  rule: rgba(INK, 0.16),
  ghost: rgba(INK, 0.07),
};
export const accent = rgba(ACCENT, 1);
export const accentSoft = rgba(ACCENT, 0.55);

const PLATE_FALLBACK = { light: "#1b1a17", dark: "#0b0b0a" };
const plateCache: Record<string, string> = {};

/** The plate colour of the current theme, read once from the CSS tokens. */
export function plateColour(dark: boolean): string {
  const key = dark ? "dark" : "light";
  if (!plateCache[key]) {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--plate").trim();
    plateCache[key] = v || PLATE_FALLBACK[key];
  }
  return plateCache[key];
}

/** Clears the whole canvas and lays the plate down again. Called first, every frame. */
export function clearPlate(ctx: CanvasRenderingContext2D, w: number, h: number, dark: boolean) {
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = plateColour(dark);
  ctx.fillRect(0, 0, w, h);
}

let monoFamily = "";
/** IBM Plex Mono as loaded by next/font (the --font-mono variable), with fallbacks. */
export function mono(size = 11, weight = 400): string {
  if (!monoFamily) {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim();
    monoFamily = `${v ? v + ", " : ""}"IBM Plex Mono", ui-monospace, Menlo, monospace`;
  }
  return `${weight} ${size}px ${monoFamily}`;
}

/** Snap a coordinate so a 1px line lands on whole device pixels. */
export const px = (v: number) => Math.round(v) + 0.5;

export function hline(ctx: CanvasRenderingContext2D, x0: number, x1: number, y: number) {
  const yy = px(y);
  ctx.beginPath();
  ctx.moveTo(Math.round(x0), yy);
  ctx.lineTo(Math.round(x1), yy);
  ctx.stroke();
}

export function vline(ctx: CanvasRenderingContext2D, x: number, y0: number, y1: number) {
  const xx = px(x);
  ctx.beginPath();
  ctx.moveTo(xx, Math.round(y0));
  ctx.lineTo(xx, Math.round(y1));
  ctx.stroke();
}

/**
 * Annotation text: 11px mono, plate ink at 70%. Returns the text width.
 * `sub` draws a trailing chemical subscript (CO₂, NO₂) at a smaller size,
 * because the subset mono face has no ₂ glyph.
 */
export function text(
  ctx: CanvasRenderingContext2D,
  s: string,
  x: number,
  y: number,
  o: { align?: CanvasTextAlign; colour?: string; size?: number; weight?: number; sub?: string; halo?: string; haloWidth?: number } = {},
): number {
  const size = o.size ?? 11;
  ctx.font = mono(size, o.weight);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = o.colour ?? ink.label;
  const main = ctx.measureText(s).width;
  let subW = 0;
  if (o.sub) {
    ctx.font = mono(Math.round(size * 0.72), o.weight);
    subW = ctx.measureText(o.sub).width;
    ctx.font = mono(size, o.weight);
  }
  const total = main + subW;
  const left = o.align === "right" || o.align === "end" ? x - total : o.align === "center" ? x - total / 2 : x;
  ctx.textAlign = "left";
  if (o.halo) {
    // a cartographer's halo: legible over imagery without a box behind it
    ctx.save();
    // a soft halo over imagery; a solid one (haloWidth) breaks a line behind the label
    if (!o.haloWidth) ctx.globalAlpha *= 0.7;
    ctx.strokeStyle = o.halo;
    ctx.lineWidth = o.haloWidth ?? 2;
    ctx.lineJoin = "round";
    ctx.strokeText(s, Math.round(left), Math.round(y));
    ctx.restore();
  }
  ctx.fillText(s, Math.round(left), Math.round(y));
  if (o.sub) {
    ctx.font = mono(Math.round(size * 0.72), o.weight);
    ctx.fillText(o.sub, Math.round(left + main), Math.round(y + size * 0.22));
  }
  return total;
}

/** A hairline neatline around a panel, on whole pixels. */
export function neatline(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, colour = ink.rule) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1;
  ctx.strokeRect(Math.round(x0) - 0.5, Math.round(y0) - 0.5, Math.round(x1 - x0) + 1, Math.round(y1 - y0) + 1);
}

export function measure(ctx: CanvasRenderingContext2D, s: string, size = 11): number {
  ctx.font = mono(size);
  return ctx.measureText(s).width;
}

/** A sequential ramp baked into 256 CSS colour strings, so frames allocate nothing. */
export function rampLUT(stops: RGB[], n = 256): string[] {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * (stops.length - 1);
    const j = Math.min(Math.floor(x), stops.length - 2);
    const f = x - j;
    const a = stops[j];
    const b = stops[j + 1];
    out.push(`rgb(${Math.round(lerp(a[0], b[0], f))},${Math.round(lerp(a[1], b[1], f))},${Math.round(lerp(a[2], b[2], f))})`);
  }
  return out;
}
export const pick = (lut: string[], k: number) => lut[Math.round(clamp(k) * (lut.length - 1))];

/**
 * Critically damped follow (Game Programming Gems 4, "SmoothDamp").
 * Moves `s.x` toward `target` over roughly `time` seconds with no overshoot.
 */
export type Damped = { x: number; v: number };
export function damp(s: Damped, target: number, time: number, dt: number) {
  const omega = 2 / time;
  const k = omega * dt;
  const e = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
  const change = s.x - target;
  const temp = (s.v + omega * change) * dt;
  s.v = (s.v - omega * temp) * e;
  s.x = target + (change + temp) * e;
}

/** Deterministic hash in 0..1, for fixed jitter that does not flicker. */
export const hash1 = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
