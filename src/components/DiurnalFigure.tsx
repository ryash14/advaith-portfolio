import { useId } from "react";
import styles from "./DiurnalFigure.module.css";
import { Rich } from "./Rich";

/*
 * Schematic of the AETHER-CO₂ idea: one afternoon satellite overpass, and the
 * 24-hour surface CO₂ cycle reconstructed outward from it. The curve is a
 * qualitative shape (high before dawn, low mid-afternoon), not data.
 */

const W = 640;
const H = 300;
const X0 = 24;
const X1 = W - 24;
const Y_TOP = 64;
const Y_BOT = 232;
const OVERPASS = 13.5;

const shape = (h: number) =>
  0.62 * Math.cos((2 * Math.PI * (h - 5.5)) / 24) + 0.2 * Math.cos((4 * Math.PI * (h - 7)) / 24);

const MAX = 0.8;
const MIN = -0.6;
const x = (h: number) => X0 + ((X1 - X0) * h) / 24;
const y = (h: number) => Y_BOT - ((shape(h) - MIN) / (MAX - MIN)) * (Y_BOT - Y_TOP);
const pt = (h: number) => `${x(h).toFixed(1)} ${y(h).toFixed(1)}`;

function path(from: number, to: number) {
  const step = from < to ? 0.25 : -0.25;
  const pts: string[] = [];
  for (let h = from; step > 0 ? h <= to : h >= to; h += step) pts.push(pt(h));
  return `M${pts.join(" L")}`;
}

const backward = path(OVERPASS, 0);
const forward = path(OVERPASS, 24);
const hours = Array.from({ length: 25 }, (_, h) => h);
const ticks = [0, 6, 12, 18, 24];

export function DiurnalFigure({ caption = true }: { caption?: boolean }) {
  const id = useId();
  const ox = x(OVERPASS);
  const oy = y(OVERPASS);

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
      >
        <title id={`${id}-t`}>From one satellite observation to a 24-hour CO₂ cycle</title>
        <desc id={`${id}-d`}>
          A schematic curve of surface CO₂ over a day: highest before dawn and lowest in the mid-afternoon. A single
          satellite observation at about 13:30 is marked, and the hourly cycle is reconstructed outward from it.
        </desc>

        <rect className={styles.night} x={x(0)} y={Y_TOP - 28} width={x(6) - x(0)} height={Y_BOT - Y_TOP + 44} />
        <rect className={styles.night} x={x(18)} y={Y_TOP - 28} width={x(24) - x(18)} height={Y_BOT - Y_TOP + 44} />
        <text className={styles.small} x={x(3)} y={Y_TOP - 12} textAnchor="middle">
          night
        </text>

        <line className={styles.axis} x1={X0} x2={X1} y1={Y_BOT + 16} y2={Y_BOT + 16} />
        {ticks.map((h) => (
          <g key={h}>
            <line className={styles.axis} x1={x(h)} x2={x(h)} y1={Y_BOT + 16} y2={Y_BOT + 22} />
            <text
              className={styles.small}
              x={x(h)}
              y={Y_BOT + 42}
              textAnchor={h === 0 ? "start" : h === 24 ? "end" : "middle"}
            >
              {String(h).padStart(2, "0")}:00
            </text>
          </g>
        ))}

        <g className={styles.beam}>
          <line x1={ox} x2={ox} y1={10} y2={oy - 9} />
          <text className={`${styles.label} ${styles.wide}`} x={ox + 12} y={24}>
            One satellite overpass, about 13:30
          </text>
          <text className={`${styles.label} ${styles.narrow}`} x={ox - 12} y={24} textAnchor="end">
            Overpass, 13:30
          </text>
        </g>

        <path className={`${styles.curve} ${styles.draw}`} d={backward} pathLength={1} />
        <path className={`${styles.curve} ${styles.draw}`} d={forward} pathLength={1} />

        <g className={styles.hours}>
          {hours.map((h) => (
            <circle key={h} cx={x(h)} cy={y(h)} r={2.6} style={{ animationDelay: `${0.9 + Math.abs(h - OVERPASS) * 0.035}s` }} />
          ))}
        </g>

        <text className={`${styles.label} ${styles.curveLabel}`} x={X1} y={y(24) - 30} textAnchor="end">
          Reconstructed, hour by hour
        </text>

        <g className={styles.obs}>
          <circle className={styles.halo} cx={ox} cy={oy} r={11} />
          <circle className={styles.dot} cx={ox} cy={oy} r={6} />
        </g>
      </svg>
      {caption && (
        <figcaption className={styles.caption}>
          <Rich>
            Schematic of AETHER-CO₂. Carbon-observing satellites pass over a location in India about once a day, in the
            early afternoon, when surface CO₂ is near its daily low. The framework reconstructs the other 23 hours.
          </Rich>
        </figcaption>
      )}
    </figure>
  );
}
