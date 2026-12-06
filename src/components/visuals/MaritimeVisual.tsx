"use client";

import { useRef } from "react";
import { clamp, lerp, noise2, useCanvas, type Frame } from "./useCanvas";
import { accent, clearPlate, hash1, hline, ink, measure, neatline, text, vline } from "./kit";
import styles from "./visuals.module.css";

/*
 * Schematic, not data. A SAR image of open sea builds up as the swath scans
 * across. Ships broadcasting AIS are known everywhere: their reports trail
 * behind them. When the scan reaches a ship it is detected; an AIS ship's
 * reported track is propagated to image time as an uncertainty ellipse, and
 * the detection inside it is matched. A detection with no AIS behind it is
 * a dark vessel, flagged in the accent.
 */

type Ship = { x: number; y: number; vx: number; vy: number; ais: boolean; big: boolean };

// positions in unit coordinates of the image; velocities in units per second
const SHIPS: Ship[] = [
  { x: 0.12, y: 0.3, vx: 0.006, vy: 0.002, ais: true, big: true },
  { x: 0.29, y: 0.5, vx: -0.004, vy: -0.003, ais: false, big: false },
  { x: 0.45, y: 0.24, vx: 0.005, vy: 0.003, ais: true, big: false },
  { x: 0.56, y: 0.74, vx: -0.006, vy: 0.002, ais: false, big: true },
  { x: 0.72, y: 0.3, vx: -0.005, vy: 0.004, ais: true, big: false },
  { x: 0.8, y: 0.66, vx: 0.004, vy: -0.004, ais: true, big: true },
  { x: 0.93, y: 0.42, vx: -0.004, vy: -0.002, ais: true, big: false },
];

const SWEEP = 10; // seconds per cycle
const SCAN = 7.6; // of which the scan takes this long, then holds, then fades
const STILL = SCAN * 0.7; // most ships imaged, both dark vessels flagged, scan still visible

/** Cool SAR amplitude ramp, from calm sea to bright return. */
function speckleLayer(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  const g = c.getContext("2d")!;
  const img = g.createImageData(c.width, c.height);
  const d = img.data;
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      // wind streaks: low-frequency texture stretched along one direction
      const u = x * 0.9 + y * 0.45;
      const v = -x * 0.45 + y * 0.9;
      const mean = 0.1 + noise2(u * 0.006, v * 0.03) * 0.16 + noise2(x * 0.015, y * 0.015) * 0.06;
      // three-look speckle: mean of three exponential draws
      const look = -(Math.log(rnd() + 1e-6) + Math.log(rnd() + 1e-6) + Math.log(rnd() + 1e-6)) / 3;
      const a = Math.sqrt(clamp(mean * look, 0, 1.4)); // amplitude
      const i = (y * c.width + x) * 4;
      // Cool sea ramp with a soft vignette: calm water reads deep blue-green, bright returns pale.
      const vx = x / c.width - 0.5;
      const vy = y / c.height - 0.5;
      const vig = 1 - (vx * vx + vy * vy) * 0.9;
      d[i] = (12 + a * 58) * vig;
      d[i + 1] = (28 + a * 92) * vig;
      d[i + 2] = (40 + a * 104) * vig;
      d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}

/** Corner brackets around a detection. */
function brackets(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, l: number) {
  const x0 = Math.round(x - r) + 0.5;
  const y0 = Math.round(y - r) + 0.5;
  const x1 = Math.round(x + r) + 0.5;
  const y1 = Math.round(y + r) + 0.5;
  ctx.beginPath();
  ctx.moveTo(x0, y0 + l);
  ctx.lineTo(x0, y0);
  ctx.lineTo(x0 + l, y0);
  ctx.moveTo(x1 - l, y0);
  ctx.lineTo(x1, y0);
  ctx.lineTo(x1, y0 + l);
  ctx.moveTo(x1, y1 - l);
  ctx.lineTo(x1, y1);
  ctx.lineTo(x1 - l, y1);
  ctx.moveTo(x0 + l, y1);
  ctx.lineTo(x0, y1);
  ctx.lineTo(x0, y1 - l);
  ctx.stroke();
}

/** A label on a short leader from (x, y), placed toward the side with room. */
function leader(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, r: number, right0: number, colour: string) {
  const lw = measure(ctx, s);
  const right = x + r + 22 + lw < right0 - 4;
  const sx = right ? x + r : x - r;
  const ex = right ? sx + 8 : sx - 8;
  const ey = y - r - 6;
  ctx.strokeStyle = colour;
  ctx.beginPath();
  ctx.moveTo(Math.round(sx) + 0.5, Math.round(y - r) + 0.5);
  ctx.lineTo(Math.round(ex) + 0.5, Math.round(ey) + 0.5);
  ctx.lineTo(Math.round(ex + (right ? 6 : -6)) + 0.5, Math.round(ey) + 0.5);
  ctx.stroke();
  text(ctx, s, right ? ex + 9 : ex - 9, ey + 4, { colour, align: right ? "left" : "right" });
}

export function MaritimeVisual() {
  const speckle = useRef<HTMLCanvasElement | null>(null);

  const ref = useCanvas(
    ({ ctx, w, h, t, pointer, dark }: Frame) => {
      clearPlate(ctx, w, h, dark);
      ctx.lineWidth = 1;

      // ---- Layout: header row, image inside a neatline, legend row --------
      const pad = Math.round(clamp(w * 0.035, 14, 28));
      const narrow = w < 480;
      const yHead = pad + 8;
      const yFoot = h - pad + 1;
      const x0 = pad;
      const x1 = w - pad;
      const y0 = yHead + 10;
      const y1 = yFoot - 18;
      const mw = x1 - x0;
      const mh = y1 - y0;
      const unit = Math.min(mw, mh * 1.6);

      if (!speckle.current || speckle.current.width !== Math.round(mw) || speckle.current.height !== Math.round(mh)) {
        speckle.current = speckleLayer(mw, mh);
      }

      const tc = t % SWEEP;
      const k = clamp(tc / SCAN);
      const fade = tc > SWEEP - 0.8 ? clamp((SWEEP - tc) / 0.8) : 1;
      const tilt = mh * 0.14;
      const scanX0 = x0 - tilt;
      const scanX1 = x1 + tilt;
      // the scan line's x at height y, for scan progress kk
      const scanAt = (y: number, kk: number) => lerp(scanX0, scanX1, kk) + tilt * (1 - (2 * (y - y0)) / mh);
      const sx = lerp(scanX0, scanX1, k);

      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, y0, mw, mh);
      ctx.clip();

      // ---- The image: speckle behind the scan line ------------------------
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(sx + tilt, y0);
      ctx.lineTo(sx - tilt, y1);
      ctx.lineTo(x0, y1);
      ctx.closePath();
      ctx.clip();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(speckle.current, x0, y0, mw, mh);
      ctx.restore();

      if (k > 0 && k < 1) {
        ctx.strokeStyle = ink.mid;
        ctx.beginPath();
        ctx.moveTo(sx + tilt, y0);
        ctx.lineTo(sx - tilt, y1);
        ctx.stroke();
      }

      // ---- Ships ----------------------------------------------------------
      let hover: { x: number; y: number; ship: Ship; imaged: boolean } | null = null;
      let detected = 0;
      let dark0 = 0;
      const b = Math.round(clamp(unit * 0.034, 8, 12));
      for (let n = 0; n < SHIPS.length; n++) {
        const s = SHIPS[n];
        const px0 = (time: number) => x0 + (s.x + s.vx * time) * mw;
        const py0 = (time: number) => y0 + (s.y + s.vy * time) * mh;
        const x = px0(tc);
        const y = py0(tc);
        const ang = Math.atan2(s.vy * mh, s.vx * mw);
        const cos = Math.cos(ang);
        const sin = Math.sin(ang);

        // Image time: when the scan line crossed this ship (fixed-point steps).
        let ti = tc;
        for (let i = 0; i < 3; i++) {
          const kk = clamp((px0(ti) - tilt * (1 - (2 * (py0(ti) - y0)) / mh) - scanX0) / (scanX1 - scanX0));
          ti = kk * SCAN;
        }
        const ix = px0(ti);
        const iy = py0(ti);
        const imaged = tc >= ti && scanAt(iy, k) >= ix;

        // AIS: periodic reports trailing the ship, joined by a dotted hairline.
        if (s.ais) {
          const step = unit * 0.05;
          ctx.strokeStyle = ink.faint;
          ctx.setLineDash([1, 3]);
          ctx.beginPath();
          ctx.moveTo(x - cos * step * 4.5, y - sin * step * 4.5);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.setLineDash([]);
          for (let r = 1; r <= 4; r++) {
            const d = step * r;
            ctx.strokeStyle = r === 1 ? ink.strong : r === 2 ? ink.label : r === 3 ? ink.mid : ink.faint;
            ctx.beginPath();
            ctx.arc(x - cos * d, y - sin * d, 1.8, 0, Math.PI * 2);
            ctx.stroke();
          }
          // latest report and its heading
          ctx.strokeStyle = ink.mid;
          ctx.beginPath();
          ctx.moveTo(x + cos * 4, y + sin * 4);
          ctx.lineTo(x + cos * 11, y + sin * 11);
          ctx.stroke();
          ctx.fillStyle = ink.strong;
          ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3);
        }

        if (!imaged) {
          if (s.ais && pointer && Math.hypot(pointer.x - x, pointer.y - y) < 18) hover = { x, y, ship: s, imaged };
          continue;
        }
        detected++;

        // The SAR return at its image-time position: a bright core, and
        // faint cross-shaped sidelobes on the larger ships.
        ctx.globalAlpha = fade;
        const len = s.big ? 5 : 3.5;
        // Wake: two faint lines trailing the return, opening in a V.
        const wl = unit * (s.big ? 0.16 : 0.1);
        ctx.strokeStyle = "rgba(200,232,244,0.32)";
        ctx.lineWidth = 1;
        for (const sgn of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(ix - cos * len, iy - sin * len);
          ctx.lineTo(ix - cos * (len + wl) - sgn * -sin * wl * 0.22, iy - sin * (len + wl) + sgn * cos * wl * 0.22 * -1);
          ctx.stroke();
        }
        ctx.strokeStyle = "rgba(236,248,252,0.98)";
        ctx.lineWidth = s.big ? 2.6 : 2;
        ctx.beginPath();
        ctx.moveTo(ix - cos * len, iy - sin * len);
        ctx.lineTo(ix + cos * len, iy + sin * len);
        ctx.stroke();
        ctx.lineWidth = 1;
        if (s.big) {
          ctx.strokeStyle = ink.faint;
          hline(ctx, ix - 15, ix + 15, iy);
          vline(ctx, ix, iy - 10, iy + 10);
        }

        if (s.ais) {
          // The AIS track propagated to image time: an uncertainty ellipse along the heading.
          const off = (hash1(n) - 0.5) * 5;
          ctx.save();
          ctx.translate(ix + cos * 2 - sin * off, iy + sin * 2 + cos * off);
          ctx.rotate(ang);
          ctx.strokeStyle = ink.mid;
          ctx.beginPath();
          ctx.ellipse(0, 0, b * 2.1, b * 1.05, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          ctx.strokeStyle = ink.strong;
          brackets(ctx, ix, iy, b * 0.7, 3);
        } else {
          dark0++;
          ctx.strokeStyle = accent;
          brackets(ctx, ix, iy, b, 4);
          leader(ctx, "no AIS", ix, iy, b, x1, accent);
        }
        ctx.globalAlpha = 1;
        if (pointer && Math.hypot(pointer.x - ix, pointer.y - iy) < 18) hover = { x: ix, y: iy, ship: s, imaged };
      }

      if (hover && hover.ship.ais) {
        leader(ctx, hover.imaged ? "AIS, matched" : "AIS", hover.x, hover.y, hover.imaged ? b * 0.7 : 5, x1, ink.strong);
      }
      ctx.restore(); // image clip
      neatline(ctx, x0, y0, x1, y1);

      // ---- Header: what this is, and a running count ----------------------
      text(ctx, narrow ? "SAR, one pass" : "SAR image, one pass", x0, yHead);
      const dw = text(ctx, String(dark0), x1, yHead, { align: "right", colour: accent });
      const nw = text(ctx, "no AIS ", x1 - dw, yHead, { align: "right", colour: accent });
      const cw = text(ctx, String(detected), x1 - dw - nw - 14, yHead, { align: "right", colour: ink.strong });
      text(ctx, "detected ", x1 - dw - nw - 14 - cw, yHead, { align: "right" });

      // ---- Legend ---------------------------------------------------------
      let lx = x0;
      const ly = yFoot - 4;
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = i === 2 ? ink.strong : i === 1 ? ink.label : ink.mid;
        ctx.beginPath();
        ctx.arc(lx + 2 + i * 6, ly, 1.8, 0, Math.PI * 2);
        ctx.stroke();
      }
      lx += 22;
      lx += text(ctx, narrow ? "AIS" : "AIS reports", lx, yFoot) + 14;
      ctx.strokeStyle = ink.label;
      ctx.beginPath();
      ctx.ellipse(lx + 8, ly, 8, 4, 0, 0, Math.PI * 2);
      ctx.stroke();
      lx += 22;
      lx += text(ctx, narrow ? "predicted" : "predicted at image time", lx, yFoot) + 14;
      ctx.strokeStyle = ink.strong;
      brackets(ctx, lx + 4, ly, 4, 2);
      lx += 14;
      text(ctx, "detection", lx, yFoot);
    },
    { stillAt: STILL },
  );

  return (
    <div className={styles.frame}>
      <canvas ref={ref} className={`${styles.canvas} ${styles.interactive}`} aria-hidden />
    </div>
  );
}
