"use client";

import { useRef } from "react";
import { clamp, noise2, useCanvas, type Frame } from "./useCanvas";
import {
  accent,
  accentSoft,
  clearPlate,
  damp,
  hash1,
  hline,
  ink,
  measure,
  pick,
  plateColour,
  px,
  rampLUT,
  text,
  vline,
  type Damped,
} from "./kit";
import styles from "./visuals.module.css";

/*
 * Schematic, not data. Panel a: a surface CO₂ field as a stipple, dots
 * swelling at night when the boundary layer is shallow. One overpass at 13:30
 * samples it along a narrow swath. Panel b: the day on a time axis; the
 * observation (accent) seeds 24 hourly estimates, which fill outward from it
 * with uncertainty that grows with distance from the overpass.
 */

const DAY = 14; // seconds per simulated day
const OVERPASS = 13.5;
const PASS = 0.5; // the pass takes ±0.5 h of the simulated clock
const FILL_RATE = 2.2; // estimate slots revealed per simulated hour after the pass
const STILL_HOUR = 17.2; // mid-fill: the overpass, its neighbours filled, the night still empty

/** Qualitative surface CO₂ shape: high before dawn, lowest mid-afternoon. 0..1 */
const co2 = (h: number) =>
  clamp((0.62 * Math.cos((2 * Math.PI * (h - 5.5)) / 24) + 0.2 * Math.cos((4 * Math.PI * (h - 7)) / 24) + 0.62) / 1.42);

/** One warm grey ramp for the field: dim plate grey to bone. */
const FIELD = rampLUT([
  [78, 74, 67],
  [132, 126, 114],
  [190, 183, 168],
  [226, 220, 206],
]);

const pad2 = (n: number) => String(n).padStart(2, "0");
const clock = (h: number, step = 10) => {
  const m = Math.floor(((h % 1) * 60) / step) * step;
  return `${pad2(Math.floor(h) % 24)}:${pad2(m)}`;
};

/** Fixed per-hour jitter so the estimates sit near, not on, the cycle. */
const JITTER = Array.from({ length: 24 }, (_, i) => (hash1(i + 3) - 0.5) * 0.06);

export function Co2Visual() {
  const scrub = useRef<{ hour: Damped; reveal: Damped; active: boolean }>({
    hour: { x: STILL_HOUR, v: 0 },
    reveal: { x: 0, v: 0 },
    active: false,
  });

  const ref = useCanvas(
    ({ ctx, w, h, t, dt, pointer, dark, still }: Frame) => {
      clearPlate(ctx, w, h, dark);

      // ---- Layout, all from w and h --------------------------------------
      const pad = Math.round(clamp(w * 0.035, 14, 28));
      const L = pad;
      const R = w - pad;
      const narrow = w < 480;
      const yHead = pad + 8;
      const fy0 = yHead + 12;
      const fy1 = Math.round(fy0 + (h - fy0 - pad) * 0.36);
      const yLabB = fy1 + Math.round(clamp(h * 0.08, 18, 30));
      const py0 = yLabB + 12;
      const py1 = h - pad - 17;
      const yTicks = h - pad;
      const X = (hour: number) => L + (hour / 24) * (R - L);
      const Y = (v: number) => py1 - 5 - v * (py1 - py0 - 10);

      // ---- Clock: auto-play, or scrubbed by the pointer --------------------
      const autoHour = ((t / DAY) * 24) % 24;
      const s = scrub.current;
      const scrubbing = !!pointer && pointer.x >= L - 8 && pointer.x <= R + 8;
      if (scrubbing) {
        const target = Math.floor(clamp((pointer!.x - L) / (R - L), 0, 0.9999) * 24) + 0.5;
        if (!s.active) s.hour.x = autoHour;
        if (still || dt === 0) s.hour.x = target;
        else damp(s.hour, target, 0.09, dt);
      }
      s.active = scrubbing;
      if (still) s.reveal.x = scrubbing ? 1 : 0;
      else if (dt > 0) damp(s.reveal, scrubbing ? 1 : 0, 0.18, dt);
      const reveal = clamp(s.reveal.x);
      const hour = scrubbing ? s.hour.x : autoHour;

      // Overpass progress: 0 before, 0..1 during, 1 after (until midnight).
      const pass = scrubbing ? 1 : clamp((autoHour - (OVERPASS - PASS)) / (2 * PASS));
      const spread = (autoHour - OVERPASS - PASS * 0.2) * FILL_RATE;
      const dayFade = autoHour > 23.2 ? clamp((24 - autoHour) / 0.8) : 1;

      // ---- Panel a: the field ---------------------------------------------
      ctx.lineWidth = 1;
      text(ctx, "a  surface CO", L, yHead, { sub: "2" });
      const readout = scrubbing ? clock(hour, 60) : clock(hour);
      const rw = text(ctx, readout, R, yHead, { align: "right", colour: ink.strong });
      text(ctx, "local time", R - rw - 8, yHead, { align: "right" });

      const level = co2(hour);
      const spacing = clamp((R - L) / 58, 6, 11);
      const cols = Math.floor((R - L) / spacing);
      const rows = Math.max(3, Math.floor((fy1 - fy0) / spacing));
      const gx = L + (R - L - (cols - 1) * spacing) / 2;
      const gy = fy0 + (fy1 - fy0 - (rows - 1) * spacing) / 2;

      // The swath: a narrow strip on a slightly inclined ground track, placed
      // over 13:30 on the time axis so the two panels read together.
      const xo = X(OVERPASS);
      const tilt = (fy1 - fy0) * 0.16;
      const half = spacing * 1.6;
      const trackX = (y: number) => xo + tilt * (0.5 - (y - fy0) / (fy1 - fy0)) * 2;
      const satY = fy0 + (fy1 - fy0) * pass;
      const passing = pass > 0 && pass < 1;

      for (let r = 0; r < rows; r++) {
        const y = gy + r * spacing;
        const cx = trackX(y);
        for (let c = 0; c < cols; c++) {
          const x = gx + c * spacing;
          const u = (x - L) / (R - L);
          const q = (y - fy0) / (fy1 - fy0);
          const n = noise2(u * 9 + t * 0.06, q * 3 - t * 0.02);
          // two towns, whose night-time build-up stands out from the background
          const towns = Math.exp(-((u - 0.24) ** 2 * 60 + (q - 0.55) ** 2 * 3)) + 0.8 * Math.exp(-((u - 0.78) ** 2 * 90 + (q - 0.35) ** 2 * 4));
          const v = clamp(0.08 + level * 0.42 + (n - 0.5) * 0.5 + towns * (0.12 + level * 0.45));
          const inSwath = Math.abs(x - cx) <= half;
          const sampled = inSwath && passing && y <= satY;
          ctx.fillStyle = sampled ? accent : pick(FIELD, v);
          ctx.beginPath();
          ctx.arc(x, y, 0.6 + v * spacing * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ground track (dashed, ahead of the pass) and swath edges (after it).
      ctx.strokeStyle = pass > 0 ? accentSoft : ink.faint;
      ctx.setLineDash(pass > 0 ? [] : [2, 4]);
      for (const side of pass > 0 ? [-1, 1] : [0]) {
        ctx.beginPath();
        ctx.moveTo(trackX(fy0 - 6) + side * (half + spacing / 2), fy0 - 6);
        ctx.lineTo(trackX(fy1 + 6) + side * (half + spacing / 2), fy1 + 6);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      if (passing) {
        // The satellite: a scan line across the swath and a small mark.
        const sx = trackX(satY);
        ctx.strokeStyle = accent;
        hline(ctx, sx - half - spacing, sx + half + spacing, satY);
        ctx.fillStyle = accent;
        ctx.fillRect(Math.round(sx) - 2, Math.round(satY) - 2, 5, 5);
      }

      // ---- Panel b: the day on a time axis --------------------------------
      text(ctx, narrow ? "b  hourly estimates" : "b  24 hourly estimates", L, yLabB);
      // legend: dashed cycle
      const lgW = measure(ctx, "diurnal cycle");
      ctx.strokeStyle = ink.mid;
      ctx.setLineDash([2, 3]);
      hline(ctx, R - lgW - 26, R - lgW - 8, yLabB - 4);
      ctx.setLineDash([]);
      text(ctx, "diurnal cycle", R, yLabB, { align: "right" });

      // Night, hatched: before 06 and after 18 (schematic sunrise and sunset).
      ctx.save();
      ctx.beginPath();
      ctx.rect(X(0), py0, X(6) - X(0), py1 - py0);
      ctx.rect(X(18), py0, X(24) - X(18), py1 - py0);
      ctx.clip();
      ctx.strokeStyle = ink.ghost;
      ctx.beginPath();
      for (let d = -(py1 - py0); d < R - L; d += 5) {
        ctx.moveTo(L + d, py1);
        ctx.lineTo(L + d + (py1 - py0), py0);
      }
      ctx.stroke();
      ctx.restore();
      if (X(6) - X(0) > 44) {
        text(ctx, "night", X(0) + 5, py1 - 6, { colour: ink.mid, size: 10 });
        if (!narrow) text(ctx, "night", X(24) - 5, py1 - 6, { colour: ink.mid, size: 10, align: "right" });
      }

      // Axis with hourly ticks and labels at 00, 06, 12, 18, 24.
      ctx.strokeStyle = ink.mid;
      hline(ctx, L, R, py1);
      for (let i = 0; i <= 24; i++) {
        const major = i % 6 === 0;
        ctx.strokeStyle = major ? ink.mid : ink.faint;
        vline(ctx, X(i), py1, py1 + (major ? 5 : 3));
        if (major) {
          const align = i === 0 ? "left" : i === 24 ? "right" : "center";
          text(ctx, pad2(i), X(i) + (i === 0 ? -0.5 : i === 24 ? 1 : 0), yTicks, { align });
        }
      }

      // The (unobserved) diurnal cycle, dashed.
      ctx.strokeStyle = ink.faint;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const hh = (i / 96) * 24;
        if (i === 0) ctx.moveTo(X(hh), Y(co2(hh)));
        else ctx.lineTo(X(hh), Y(co2(hh)));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // The overpass: dashed ahead of time, then a solid accent hairline.
      ctx.strokeStyle = pass > 0 ? accent : accentSoft;
      ctx.setLineDash(pass > 0 ? [] : [2, 3]);
      vline(ctx, xo, py0 - 2, py1);
      ctx.setLineDash([]);

      // Estimates: dot and whisker per hour; uncertainty grows away from 13:30.
      const slotW = (R - L) / 24;
      const cap = Math.max(1.5, Math.min(3, slotW * 0.2));
      const hot = Math.floor(hour);
      for (let i = 0; i < 24; i++) {
        if (i === 13) continue; // the observed hour is the accent sample below
        const d = Math.abs(i + 0.5 - OVERPASS);
        const a = Math.max(clamp((spread - d + 1) / 0.8) * dayFade, reveal);
        if (a <= 0.01) continue;
        const x = px(X(i + 0.5)) - 0.5;
        const v = co2(i + 0.5) + JITTER[i];
        const err = 0.03 + 0.011 * d;
        const yA = Y(v + err);
        const yB = Y(v - err);
        ctx.globalAlpha = a;
        ctx.strokeStyle = ink.mid;
        vline(ctx, x, yA, yB);
        hline(ctx, x - cap, x + cap + 1, yA);
        hline(ctx, x - cap, x + cap + 1, yB);
        ctx.fillStyle = ink.strong;
        ctx.beginPath();
        ctx.arc(x + 0.5, Y(v), 2, 0, Math.PI * 2);
        ctx.fill();
        if (scrubbing && i === hot) {
          // the scrubbed hour: a hairline ring around its estimate
          ctx.strokeStyle = ink.strong;
          ctx.beginPath();
          ctx.arc(x + 0.5, Y(v), 5.5, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      if (pass > 0.5) {
        ctx.globalAlpha = scrubbing ? 1 : dayFade;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(xo, Y(co2(OVERPASS)), 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Cursor: the hour now shown in panel a.
      const cx = scrubbing ? X(hot + 0.5) : X(hour);
      ctx.strokeStyle = scrubbing ? ink.strong : ink.mid;
      vline(ctx, cx, py0 - 2, py1 + 5);
      ctx.fillStyle = scrubbing ? ink.strong : ink.mid;
      ctx.beginPath();
      ctx.moveTo(px(cx) - 3.5, py0 - 6);
      ctx.lineTo(px(cx) + 3.5, py0 - 6);
      ctx.lineTo(px(cx), py0 - 1);
      ctx.closePath();
      ctx.fill();

      // The overpass label goes last, so the cursor passes behind it.
      const opLabel = "overpass 13:30";
      const opW = measure(ctx, opLabel);
      const opRight = xo + 6 + opW < R;
      text(ctx, opLabel, opRight ? xo + 6 : xo - 6, py0 + 9, { colour: accent, align: opRight ? "left" : "right", halo: plateColour(dark), haloWidth: 6 });
    },
    { stillAt: (DAY * STILL_HOUR) / 24 },
  );

  return (
    <div className={styles.frame}>
      <canvas ref={ref} className={`${styles.canvas} ${styles.interactive}`} aria-hidden />
    </div>
  );
}
