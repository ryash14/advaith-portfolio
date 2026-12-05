"use client";

import { useRef } from "react";
import { lerp, noise2, useCanvas, type Frame } from "./useCanvas";
import styles from "./visuals.module.css";

let cachedFont = "";
const bodyFont = () => (cachedFont ||= getComputedStyle(document.body).fontFamily);

/*
 * Illustration (not data): ships on a SAR-like sea. A satellite swath sweeps
 * across; detections are matched to AIS tracks, whose positions are propagated
 * to the image time with an uncertainty ellipse. Ships with no AIS are flagged.
 */

type Ship = { x: number; y: number; vx: number; vy: number; ais: boolean; seed: number };

const SHIPS: Ship[] = [
  { x: 0.12, y: 0.28, vx: 0.012, vy: 0.004, ais: true, seed: 1 },
  { x: 0.34, y: 0.62, vx: 0.01, vy: -0.006, ais: true, seed: 2 },
  { x: 0.52, y: 0.22, vx: -0.006, vy: 0.008, ais: false, seed: 3 },
  { x: 0.66, y: 0.7, vx: 0.008, vy: 0.002, ais: true, seed: 4 },
  { x: 0.82, y: 0.42, vx: -0.01, vy: -0.004, ais: true, seed: 5 },
  { x: 0.24, y: 0.84, vx: 0.006, vy: -0.002, ais: false, seed: 6 },
  { x: 0.9, y: 0.78, vx: -0.004, vy: -0.008, ais: true, seed: 7 },
  { x: 0.46, y: 0.44, vx: 0.004, vy: 0.009, ais: true, seed: 8 },
];

const SWEEP = 7; // seconds per pass
const CYAN = "110,226,255";
const AMBER = "255,184,77";

function wrap(v: number) {
  return ((v % 1) + 1) % 1;
}

export function MaritimeVisual() {
  const speckle = useRef<HTMLCanvasElement | null>(null);

  const ref = useCanvas(
    ({ ctx, w, h, t }: Frame) => {
      // Sea with SAR-like speckle (pre-rendered once per size)
      if (!speckle.current || speckle.current.width !== Math.round(w) || speckle.current.height !== Math.round(h)) {
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w));
        c.height = Math.max(1, Math.round(h));
        const g = c.getContext("2d")!;
        const img = g.createImageData(c.width, c.height);
        for (let i = 0; i < img.data.length; i += 4) {
          const p = i / 4;
          const x = p % c.width;
          const y = Math.floor(p / c.width);
          const n = noise2(x * 0.012, y * 0.012) * 0.5 + noise2(x * 0.05, y * 0.05) * 0.25;
          const s = Math.random() * 18 + n * 26;
          img.data[i] = 6 + s * 0.35;
          img.data[i + 1] = 16 + s * 0.55;
          img.data[i + 2] = 30 + s * 0.8;
          img.data[i + 3] = 255;
        }
        g.putImageData(img, 0, 0);
        speckle.current = c;
      }
      ctx.drawImage(speckle.current, 0, 0, w, h);

      // Swath sweeping left to right, slightly tilted
      const k = (t % SWEEP) / SWEEP;
      const sx = lerp(-0.25, 1.25, k) * w;
      const tilt = h * 0.18;
      const band = Math.max(70, w * 0.12);
      const grad = ctx.createLinearGradient(sx - band, 0, sx + band, 0);
      grad.addColorStop(0, `rgba(${CYAN},0)`);
      grad.addColorStop(0.5, `rgba(${CYAN},0.10)`);
      grad.addColorStop(1, `rgba(${CYAN},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sx - band - tilt, 0);
      ctx.lineTo(sx + band - tilt, 0);
      ctx.lineTo(sx + band + tilt, h);
      ctx.lineTo(sx - band + tilt, h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = `rgba(${CYAN},0.35)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - tilt, 0);
      ctx.lineTo(sx + tilt, h);
      ctx.stroke();

      const sweepXAt = (y: number) => sx - tilt + (2 * tilt * y) / h;

      for (const s of SHIPS) {
        const x = wrap(s.x + s.vx * t) * w;
        const y = wrap(s.y + s.vy * t) * h;
        const ang = Math.atan2(s.vy * h, s.vx * w);

        // AIS track (past reports) and predicted uncertainty ellipse
        if (s.ais) {
          ctx.strokeStyle = `rgba(${CYAN},0.45)`;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(ang) * 70, y - Math.sin(ang) * 70);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.setLineDash([]);
          for (let i = 1; i <= 3; i++) {
            ctx.fillStyle = `rgba(${CYAN},${0.2 + i * 0.12})`;
            ctx.beginPath();
            ctx.arc(x - Math.cos(ang) * 22 * i, y - Math.sin(ang) * 22 * i, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.save();
          ctx.translate(x + Math.cos(ang) * 10, y + Math.sin(ang) * 10);
          ctx.rotate(ang);
          ctx.strokeStyle = `rgba(${CYAN},0.55)`;
          ctx.beginPath();
          ctx.ellipse(0, 0, 22, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // The vessel itself: a bright SAR return with a faint wake
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        const wake = ctx.createLinearGradient(-36, 0, 0, 0);
        wake.addColorStop(0, "rgba(200,230,255,0)");
        wake.addColorStop(1, "rgba(200,230,255,0.25)");
        ctx.fillStyle = wake;
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.lineTo(-36, -6);
        ctx.lineTo(-36, 6);
        ctx.lineTo(0, 2);
        ctx.fill();
        ctx.fillStyle = "rgba(240,248,255,0.95)";
        ctx.beginPath();
        ctx.ellipse(0, 0, 6, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Detection: appears once the swath has passed this ship
        const passed = sweepXAt(y) > x;
        if (passed) {
          const age = (sweepXAt(y) - x) / w;
          const a = Math.max(0, 1 - age * 1.4);
          if (a > 0) {
            const col = s.ais ? CYAN : AMBER;
            const b = 13;
            ctx.strokeStyle = `rgba(${col},${a})`;
            ctx.lineWidth = 1.5;
            corners(ctx, x - b, y - b, b * 2, b * 2, 5);
            if (!s.ais) {
              ctx.font = "600 10px " + bodyFont();
              ctx.fillStyle = `rgba(${col},${a})`;
              ctx.fillText("No AIS", x + b + 4, y - b + 8);
            }
          }
        }
      }
    },
    { stillAt: SWEEP * 0.62 },
  );

  return (
    <div className={styles.frame} data-tone="dark">
      <canvas ref={ref} className={styles.canvas} aria-hidden />
      <div className={styles.overlay}>
        <span className={styles.legend}>
          <span>
            <i className={styles.dotCyan} /> AIS match
          </span>
          <span>
            <i className={styles.dotAmber} /> No AIS broadcast
          </span>
        </span>
      </div>
    </div>
  );
}

function corners(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, l: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + l);
  ctx.lineTo(x, y);
  ctx.lineTo(x + l, y);
  ctx.moveTo(x + w - l, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + l);
  ctx.moveTo(x + w, y + h - l);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w - l, y + h);
  ctx.moveTo(x + l, y + h);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + h - l);
  ctx.stroke();
}
