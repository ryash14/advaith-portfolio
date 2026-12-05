"use client";

import { clamp, noise2, ramp, useCanvas, type Frame } from "./useCanvas";
import { roundRect } from "./Co2Visual";
import styles from "./visuals.module.css";

let cachedFont = "";
const bodyFont = () => (cachedFont ||= getComputedStyle(document.body).fontFamily);

/*
 * Illustration (not data): an NO₂-like field seen at satellite resolution
 * (coarse 3.5 × 5.5 km pixels). A lens shows the same field at ~1 km.
 * The lens follows the pointer, or drifts on its own.
 */

type RGB = [number, number, number];
const LIGHT: RGB[] = [
  [255, 248, 236],
  [253, 222, 178],
  [250, 176, 114],
  [234, 110, 72],
  [190, 44, 44],
  [112, 12, 32],
];
const DARK: RGB[] = [
  [26, 18, 24],
  [70, 30, 40],
  [140, 46, 46],
  [214, 92, 58],
  [246, 160, 92],
  [255, 228, 170],
];

// Plume sources, in unit coordinates
const SOURCES = [
  { x: 0.24, y: 0.36, s: 0.09, a: 1 },
  { x: 0.58, y: 0.58, s: 0.12, a: 0.9 },
  { x: 0.8, y: 0.3, s: 0.07, a: 0.75 },
  { x: 0.42, y: 0.8, s: 0.06, a: 0.55 },
  { x: 0.12, y: 0.75, s: 0.05, a: 0.45 },
];

function field(u: number, v: number, t: number, aspect: number) {
  let s = 0;
  for (const p of SOURCES) {
    const dx = (u - p.x - Math.sin(t * 0.15 + p.y * 6) * 0.015) * aspect;
    const dy = v - p.y;
    s += p.a * Math.exp(-(dx * dx + dy * dy) / (2 * p.s * p.s));
  }
  // a "road" corridor linking two sources
  const road = Math.exp(-Math.pow((v - (0.36 + (u - 0.24) * 0.62)) * 18, 2)) * (u > 0.24 && u < 0.62 ? 0.35 : 0);
  const n = noise2(u * 9 + t * 0.05, v * 9) * 0.22 + noise2(u * 26, v * 26 - t * 0.04) * 0.12;
  return clamp(s * 0.8 + road + n - 0.08);
}

export function No2Visual() {
  const ref = useCanvas(
    ({ ctx, w, h, t, pointer, dark }: Frame) => {
      const stops = dark ? DARK : LIGHT;
      const aspect = w / h;
      const cw = w < 520 ? 26 : 34;
      const ch = Math.round(cw * (5.5 / 3.5));

      // Coarse satellite pixels
      for (let y = 0; y < h; y += ch) {
        for (let x = 0; x < w; x += cw) {
          const v = field((x + cw / 2) / w, (y + ch / 2) / h, t, aspect);
          ctx.fillStyle = ramp(stops, v);
          ctx.fillRect(x, y, cw - 1, ch - 1);
        }
      }

      // Lens position: pointer, else a slow Lissajous drift
      const r = Math.min(w, h) * (w < 520 ? 0.26 : 0.24);
      const lx = pointer ? pointer.x : w * (0.5 + 0.3 * Math.sin(t * 0.35));
      const ly = pointer ? pointer.y : h * (0.5 + 0.22 * Math.sin(t * 0.52 + 1));

      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, r, 0, Math.PI * 2);
      ctx.clip();
      const f = w < 520 ? 5 : 6;
      const x0 = Math.floor((lx - r) / f) * f;
      const y0 = Math.floor((ly - r) / f) * f;
      for (let y = y0; y < ly + r; y += f) {
        for (let x = x0; x < lx + r; x += f) {
          const v = field((x + f / 2) / w, (y + f / 2) / h, t, aspect);
          ctx.fillStyle = ramp(stops, v);
          ctx.fillRect(x, y, f, f);
        }
      }
      ctx.restore();

      // Lens ring and label
      ctx.lineWidth = 2;
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.95)";
      ctx.beginPath();
      ctx.arc(lx, ly, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(0,0,0,0.18)";
      ctx.beginPath();
      ctx.arc(lx, ly, r + 1.5, 0, Math.PI * 2);
      ctx.stroke();

      const label = "≈ 1 km";
      ctx.font = "500 12px " + bodyFont();
      const tw = ctx.measureText(label).width;
      const bx = clamp(lx - tw / 2 - 9, 6, w - tw - 24);
      const by = clamp(ly + r + 10, 6, h - 30);
      ctx.fillStyle = "rgba(20,20,24,0.78)";
      roundRect(ctx, bx, by, tw + 18, 22, 11);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx + 9, by + 11.5);
    },
    { stillAt: 2.2 },
  );

  return (
    <div className={styles.frame} data-tone="warm">
      <canvas ref={ref} className={`${styles.canvas} ${styles.interactive}`} aria-hidden />
      <div className={styles.overlay}>
        <span className={styles.chip}>Satellite pixel 3.5 × 5.5 km</span>
        <span className={styles.hint}>Move the lens</span>
      </div>
    </div>
  );
}
