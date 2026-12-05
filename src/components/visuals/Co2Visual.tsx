"use client";

import { useRef } from "react";
import { clamp, lerp, noise2, useCanvas, type Frame } from "./useCanvas";
import styles from "./visuals.module.css";

/*
 * Illustration (not data): a day passes over a field of CO₂. One satellite
 * overpass at 13:30 samples the field; 24 hourly estimates then fill in
 * outward from that single observation.
 */

const DAY = 16; // seconds per simulated day
const OVERPASS = 13.5;
const START = 2; // the animation opens before dawn

type RGB = [number, number, number];
// [hour, top colour, bottom colour]
const SKY: [number, RGB, RGB][] = [
  [0, [14, 18, 44], [30, 34, 78]],
  [4.8, [20, 24, 58], [52, 48, 96]],
  [6.2, [70, 78, 140], [246, 170, 132]],
  [8, [96, 150, 214], [196, 220, 240]],
  [13, [82, 140, 214], [178, 212, 242]],
  [17, [98, 142, 204], [214, 214, 230]],
  [18.6, [68, 66, 128], [242, 150, 118]],
  [20, [22, 26, 64], [44, 42, 92]],
  [24, [14, 18, 44], [30, 34, 78]],
];

function sky(hour: number): { top: string; bottom: string; light: number } {
  let i = 0;
  while (i < SKY.length - 2 && hour > SKY[i + 1][0]) i++;
  const [h0, t0, b0] = SKY[i];
  const [h1, t1, b1] = SKY[i + 1];
  const k = clamp((hour - h0) / (h1 - h0));
  const mix = (a: RGB, b: RGB) => `rgb(${a.map((v, j) => Math.round(lerp(v, b[j], k))).join(",")})`;
  const light = clamp(Math.sin(((hour - 6) / 12) * Math.PI) * 1.4);
  return { top: mix(t0, t1), bottom: mix(b0, b1), light };
}

/** Qualitative surface CO₂ shape: high before dawn, low mid-afternoon. 0..1 */
const co2 = (h: number) =>
  clamp((0.62 * Math.cos((2 * Math.PI * (h - 5.5)) / 24) + 0.2 * Math.cos((4 * Math.PI * (h - 7)) / 24) + 0.6) / 1.4);

const pad = (n: number) => String(n).padStart(2, "0");

export function Co2Visual() {
  const clockRef = useRef<HTMLSpanElement>(null);
  const lastLabel = useRef("");

  const ref = useCanvas(
    ({ ctx, w, h, t }: Frame) => {
      const hour = ((t / DAY) * 24 + START) % 24;
      const { top, bottom, light } = sky(hour);

      // Sky
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, top);
      g.addColorStop(1, bottom);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Sun (day) or a soft moon (night) on an arc
      const dayK = (hour - 6) / 12;
      const nightK = ((hour + 6) % 24) / 12;
      const isDay = hour >= 6 && hour <= 18;
      const k = isDay ? dayK : nightK;
      const cx = lerp(w * 0.08, w * 0.92, k);
      const cy = h * 0.62 - Math.sin(k * Math.PI) * h * 0.45;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, isDay ? 90 : 60);
      glow.addColorStop(0, isDay ? "rgba(255,236,190,0.95)" : "rgba(230,234,255,0.55)");
      glow.addColorStop(0.18, isDay ? "rgba(255,226,170,0.55)" : "rgba(220,226,255,0.18)");
      glow.addColorStop(1, "rgba(255,230,180,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(cx - 100, cy - 100, 200, 200);

      // CO₂ field: dots that swell when concentration is high
      const level = co2(hour);
      const spacing = w < 520 ? 15 : 18;
      const y0 = h * 0.22;
      const y1 = h * 0.74;
      const satX = hour >= 12 && hour <= 15 ? lerp(-w * 0.05, w * 1.05, (hour - 12) / 3) : -999;
      const sampling = Math.abs(hour - OVERPASS) < 0.45;
      for (let y = y0; y <= y1; y += spacing) {
        for (let x = spacing / 2; x < w; x += spacing) {
          const n = noise2(x * 0.018 + t * 0.06, y * 0.022 - t * 0.03);
          const v = clamp(level * (0.55 + 0.75 * n) - 0.05);
          const r = 1 + v * 2.6;
          const inSwath = sampling && Math.abs(x - satX) < 22;
          if (inSwath) {
            ctx.fillStyle = "rgba(255,196,92,0.95)";
          } else {
            const a = 0.18 + v * 0.62;
            ctx.fillStyle = light > 0.5 ? `rgba(18,34,96,${0.2 + v * 0.55})` : `rgba(236,240,255,${a})`;
          }
          ctx.beginPath();
          ctx.arc(x, y, inSwath ? r + 0.8 : r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Satellite crossing, with a scan swath while sampling
      if (satX > -999) {
        const sy = h * 0.1;
        if (sampling) {
          const sw = ctx.createLinearGradient(0, sy, 0, y1);
          sw.addColorStop(0, "rgba(255,200,110,0.35)");
          sw.addColorStop(1, "rgba(255,200,110,0.05)");
          ctx.fillStyle = sw;
          ctx.beginPath();
          ctx.moveTo(satX - 3, sy);
          ctx.lineTo(satX + 3, sy);
          ctx.lineTo(satX + 24, y1 + 8);
          ctx.lineTo(satX - 24, y1 + 8);
          ctx.closePath();
          ctx.fill();
        }
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(satX - 140, sy);
        ctx.lineTo(satX, sy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#fff";
        ctx.fillRect(satX - 7, sy - 1, 5, 2);
        ctx.fillRect(satX + 2, sy - 1, 5, 2);
        ctx.beginPath();
        ctx.arc(satX, sy, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 24 hourly estimates
      const m = Math.max(16, w * 0.05);
      const barY = h * 0.84;
      const cellH = Math.max(10, h * 0.035);
      const gap = w < 520 ? 3 : 5;
      const cellW = (w - 2 * m - gap * 23) / 24;
      ctx.fillStyle = "rgba(8,12,32,0.32)";
      roundRect(ctx, m - 8, barY - 8, w - 2 * m + 16, cellH + 16, 10);
      ctx.fill();
      const filledAll = hour >= OVERPASS || hour < 11.5;
      const spread = hour >= OVERPASS ? (hour - OVERPASS) * 9 : 24;
      for (let i = 0; i < 24; i++) {
        const x = m + i * (cellW + gap);
        const d = Math.abs(i + 0.5 - OVERPASS);
        const filled = filledAll && d <= spread;
        const isObs = i === 13 && filledAll;
        ctx.fillStyle = isObs ? "rgba(255,196,92,1)" : filled ? `rgba(255,255,255,${0.55 + co2(i + 0.5) * 0.4})` : "rgba(255,255,255,0.14)";
        roundRect(ctx, x, barY, cellW, cellH, Math.min(4, cellW / 2));
        ctx.fill();
        if (Math.floor(hour) === i) {
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.beginPath();
          ctx.moveTo(x + cellW / 2 - 4, barY - 13);
          ctx.lineTo(x + cellW / 2 + 4, barY - 13);
          ctx.lineTo(x + cellW / 2, barY - 8);
          ctx.closePath();
          ctx.fill();
        }
      }

      const label = `${pad(Math.floor(hour))}:${pad(Math.floor((hour % 1) * 6) * 10)}`;
      if (label !== lastLabel.current && clockRef.current) {
        lastLabel.current = label;
        clockRef.current.textContent = label;
      }
    },
    { stillAt: (DAY * (19.4 - START)) / 24 },
  );

  return (
    <div className={styles.frame} data-tone="dark">
      <canvas ref={ref} className={styles.canvas} aria-hidden />
      <div className={styles.overlay}>
        <span className={styles.chip}>
          Local time <span ref={clockRef} className="tabular">19:20</span>
        </span>
        <span className={`${styles.legend} ${styles.hideNarrow}`}>
          <span>
            <i className={styles.dotSun} /> One overpass
          </span>
          <span>
            <i className={styles.dotWhite} /> 24 hourly estimates
          </span>
        </span>
      </div>
    </div>
  );
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

