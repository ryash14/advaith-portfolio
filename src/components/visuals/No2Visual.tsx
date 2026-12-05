"use client";

import { useRef } from "react";
import { clamp, noise2, useCanvas, type Frame } from "./useCanvas";
import { accent, clearPlate, damp, hline, ink, measure, neatline, pick, plateColour, rampLUT, text, vline, type Damped } from "./kit";
import styles from "./visuals.module.css";

/*
 * Schematic, not data. An NO₂-like field seen at satellite resolution
 * (coarse 3.5 × 5.5 km pixels, each the mean of the field beneath it).
 * A lens shows the same field at about 1 km, where roads and point sources
 * that the coarse pixels smear out become visible. The lens follows the
 * pointer with a critically damped ease, and drifts on its own when idle.
 */

/** One sequential ramp (cividis-like: slate to straw), clear of the accent. */
const RAMP = rampLUT([
  [33, 35, 40],
  [43, 54, 72],
  [78, 86, 98],
  [128, 126, 114],
  [188, 172, 122],
  [236, 214, 146],
  [250, 238, 196],
]);

// Diffuse sources (urban areas) in unit coordinates, x across, y down
const SOURCES = [
  { x: 0.2, y: 0.42, s: 0.1, a: 0.75 },
  { x: 0.55, y: 0.55, s: 0.13, a: 0.7 },
  { x: 0.82, y: 0.28, s: 0.07, a: 0.55 },
  { x: 0.4, y: 0.86, s: 0.07, a: 0.35 },
  { x: 0.92, y: 0.8, s: 0.06, a: 0.35 },
];
// Point sources with narrow plumes blown east-south-east
const STACKS = [
  { x: 0.33, y: 0.24, a: 0.95 },
  { x: 0.68, y: 0.68, a: 0.85 },
  { x: 0.76, y: 0.44, a: 0.6 },
  { x: 0.08, y: 0.7, a: 0.5 },
];

/** Field value at (u, v) in unit coordinates; aspect = width / height. */
function field(u: number, v: number, t: number, aspect: number) {
  let s = 0;
  for (const p of SOURCES) {
    const dx = (u - p.x - Math.sin(t * 0.12 + p.y * 6) * 0.01) * aspect;
    const dy = v - p.y;
    s += p.a * Math.exp(-(dx * dx + dy * dy) / (2 * p.s * p.s));
  }
  for (const p of STACKS) {
    const dx = (u - p.x) * aspect;
    const dy = v - p.y;
    const along = dx * 0.96 + dy * 0.28 + Math.sin(t * 0.3 + p.x * 9) * 0.004;
    const across = -dx * 0.28 + dy * 0.96;
    if (along > -0.02) {
      const sw = 0.007 + Math.max(0, along) * 0.1;
      s += p.a * Math.exp(-Math.max(0, along) * 6) * Math.exp(-(across * across) / (2 * sw * sw));
    }
  }
  // Two roads: thin lines of traffic emissions, invisible at the coarse scale
  const r1 = (v - (0.42 + (u - 0.2) * 0.45)) * 1;
  const r2 = (u - (0.55 - (v - 0.55) * 0.3)) * aspect;
  s += Math.exp(-(r1 * r1) / 0.00007) * 0.4 * (u > 0.04 && u < 0.9 ? 1 : 0);
  s += Math.exp(-(r2 * r2) / 0.00006) * 0.34;
  const n = noise2(u * 6 * aspect + t * 0.04, v * 6) * 0.26 + noise2(u * 20 * aspect, v * 20 - t * 0.03) * 0.1;
  return clamp(s * 0.72 + n + 0.02);
}

let canHover: boolean | null = null;

export function No2Visual() {
  const lens = useRef<{ x: Damped; y: Damped; init: boolean }>({ x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, init: false });

  const ref = useCanvas(
    ({ ctx, w, h, t, dt, pointer, dark, still }: Frame) => {
      clearPlate(ctx, w, h, dark);
      const plate = plateColour(dark);
      const narrow = w < 480;
      ctx.lineWidth = 1;

      // ---- Layout: header row, map inside a neatline, footer row ----------
      const pad = Math.round(clamp(w * 0.035, 14, 28));
      const yHead = pad + 8;
      const yFoot = h - pad + 1;
      const x0 = pad;
      const x1 = w - pad;
      const y0 = yHead + 10;
      const y1 = yFoot - 18;
      const mw = x1 - x0;
      const mh = y1 - y0;
      const aspect = mw / mh;

      // ---- Coarse pixels: 3.5 × 5.5 shape, sized from the map ------------
      const cw = clamp(Math.round(mw / 24), 15, 34);
      const ch = (cw * 5.5) / 3.5;
      const cols = Math.ceil(mw / cw);
      const rows = Math.ceil(mh / ch);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, y0, mw, mh);
      ctx.clip();
      for (let r = 0; r < rows; r++) {
        const y = y0 + r * ch;
        for (let c = 0; c < cols; c++) {
          const x = x0 + c * cw;
          // area mean of 3 × 3 samples: a pixel averages what lies under it
          let m = 0;
          for (let j = 0; j < 3; j++) {
            const v = (y - y0 + ((j + 0.5) * ch) / 3) / mh;
            for (let i = 0; i < 3; i++) m += field((x - x0 + ((i + 0.5) * cw) / 3) / mw, v, t, aspect);
          }
          ctx.fillStyle = pick(RAMP, m / 9);
          ctx.fillRect(x, Math.round(y), cw - 1, Math.round(y + ch) - Math.round(y) - 1);
        }
      }

      // ---- Lens: pointer, else a slow drift; critically damped follow ----
      const R = Math.round(Math.min(mw * 0.5, mh) * 0.4);
      const minX = x0 + R + 10;
      const maxX = x1 - R - 10;
      const minY = y0 + R + 10;
      const maxY = y1 - R - 10;
      const cxm = (x0 + x1) / 2;
      const cym = (y0 + y1) / 2;
      const driftX = cxm + (maxX - cxm) * 0.86 * Math.sin(t * 0.19 + 0.9);
      const driftY = cym + (maxY - cym) * 0.9 * Math.sin(t * 0.31 + 1.4);
      const tx = pointer ? clamp(pointer.x, minX, Math.max(minX, maxX)) : driftX;
      const ty = pointer ? clamp(pointer.y, minY, Math.max(minY, maxY)) : driftY;
      const s = lens.current;
      if (!s.init || still) {
        s.x.x = tx;
        s.y.x = ty;
        s.x.v = s.y.v = 0;
        s.init = true;
      } else if (dt > 0) {
        damp(s.x, tx, pointer ? 0.14 : 0.5, dt);
        damp(s.y, ty, pointer ? 0.14 : 0.5, dt);
      }
      const lx = s.x.x;
      const ly = s.y.x;

      // Fine cells: 1 km on the same scale as the coarse pixels.
      const f = cw / 3.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = plate;
      ctx.fillRect(lx - R - 1, ly - R - 1, R * 2 + 2, R * 2 + 2);
      const i0 = Math.floor((lx - R - x0) / f);
      const i1 = Math.ceil((lx + R - x0) / f);
      const j0 = Math.floor((ly - R - y0) / f);
      const j1 = Math.ceil((ly + R - y0) / f);
      for (let j = j0; j < j1; j++) {
        const y = y0 + j * f;
        const v = (y - y0 + f / 2) / mh;
        for (let i = i0; i < i1; i++) {
          const x = x0 + i * f;
          ctx.fillStyle = pick(RAMP, field((x - x0 + f / 2) / mw, v, t, aspect));
          ctx.fillRect(x, y, f + 0.4, f + 0.4);
        }
      }
      ctx.restore();

      // Lens edge: a plate-coloured gap, then the accent hairline and reticle ticks.
      ctx.lineWidth = 3;
      ctx.strokeStyle = plate;
      ctx.beginPath();
      ctx.arc(lx, ly, R + 1, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = accent;
      ctx.beginPath();
      ctx.arc(lx, ly, R + 1, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        const c = Math.cos(a);
        const sn = Math.sin(a);
        ctx.beginPath();
        ctx.moveTo(Math.round(lx + c * (R + 3)) + (c ? 0 : 0.5), Math.round(ly + sn * (R + 3)) + (sn ? 0 : 0.5));
        ctx.lineTo(Math.round(lx + c * (R + 8)) + (c ? 0 : 0.5), Math.round(ly + sn * (R + 8)) + (sn ? 0 : 0.5));
        ctx.stroke();
      }

      // Leader label from the ring at 45°, toward whichever side has room.
      const label = "≈ 1 km";
      const lw = measure(ctx, label);
      const right = lx + R + lw + 30 < x1;
      const up = ly - R - 22 > y0;
      const d = Math.SQRT1_2 * (R + 1);
      const ex = lx + (right ? d : -d);
      const ey = ly + (up ? -d : d);
      const kx = ex + (right ? 8 : -8);
      const ky = Math.round(ey + (up ? -8 : 8)) + 0.5;
      const endX = kx + (right ? 8 : -8);
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(kx, ky);
      ctx.lineTo(endX, ky);
      ctx.stroke();
      text(ctx, label, right ? endX + 4 : endX - 4, ky + 4, { colour: accent, halo: plate, align: right ? "left" : "right" });
      ctx.restore(); // map clip

      neatline(ctx, x0, y0, x1, y1);

      // ---- Header: pixel size; colour bar --------------------------------
      text(ctx, narrow ? "pixel 3.5 × 5.5 km" : "satellite pixel 3.5 × 5.5 km", x0, yHead);
      const cbW = Math.round(clamp(mw * 0.16, 44, 120));
      const highW = measure(ctx, "high");
      const cbX1 = x1 - highW - 6;
      const cbX0 = cbX1 - cbW;
      for (let i = 0; i < cbW; i++) {
        ctx.fillStyle = pick(RAMP, i / (cbW - 1));
        ctx.fillRect(cbX0 + i, yHead - 7, 1, 6);
      }
      text(ctx, "high", x1, yHead, { align: "right" });
      const lowW = text(ctx, "low", cbX0 - 6, yHead, { align: "right" });
      if (!narrow) text(ctx, "NO", cbX0 - 6 - lowW - 12, yHead, { align: "right", colour: ink.strong, sub: "2" });

      // ---- Footer: scale bar; hint ---------------------------------------
      const bar = Math.round(f * 5);
      ctx.strokeStyle = ink.strong;
      hline(ctx, x0, x0 + bar, yFoot - 4);
      vline(ctx, x0, yFoot - 8, yFoot - 3);
      vline(ctx, x0 + bar, yFoot - 8, yFoot - 3);
      text(ctx, "5 km", x0 + bar + 6, yFoot);
      if (canHover === null) canHover = window.matchMedia("(hover: hover)").matches;
      if (canHover && !narrow) text(ctx, "the lens follows the pointer", x1, yFoot, { align: "right", colour: ink.mid });
    },
    { stillAt: 45.2 },
  );

  return (
    <div className={styles.frame}>
      <canvas ref={ref} className={`${styles.canvas} ${styles.interactive}`} aria-hidden />
    </div>
  );
}
