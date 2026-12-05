"use client";

import { useEffect, useRef } from "react";
import { usePlayback } from "./playback";

export type Frame = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Seconds since the animation started (frozen under reduced motion). */
  t: number;
  dt: number;
  /** Pointer position in CSS pixels, or null when outside. */
  pointer: { x: number; y: number } | null;
  dark: boolean;
  /** True when no animation loop runs (reduced motion or paused): draw a settled still. */
  still: boolean;
};

/**
 * Drives a canvas illustration: DPR-aware sizing, runs only while on screen,
 * draws a single still frame under prefers-reduced-motion.
 */
export function useCanvas(draw: (f: Frame) => void, opts: { stillAt?: number } = {}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const { paused } = usePlayback();
  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Paused figures behave like reduced motion: one still frame, pointer still works.
    const reduce = paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let last = 0;
    const saved = canvas.dataset.t ? Number(canvas.dataset.t) : NaN;
    let t = Number.isFinite(saved) ? saved : (opts.stillAt ?? 0);
    let pointer: Frame["pointer"] = null;

    const dark = () => document.documentElement.dataset.theme === "dark";
    const render = (dt: number) => {
      if (w < 1 || h < 1) return;
      drawRef.current({ ctx, w, h, t, dt, pointer, dark: dark(), still: reduce });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(0);
    };

    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      render(dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      canvas.dataset.t = String(t); // resume or freeze from the same moment
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.05 });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (reduce) render(0);
    };
    const onLeave = () => {
      pointer = null;
      if (reduce) render(0);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);

    // Annotations are set in IBM Plex Mono: redraw once the webfont is ready.
    let alive = true;
    document.fonts?.ready.then(() => alive && render(0));

    const themeObs = new MutationObserver(() => render(0));
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      alive = false;
      stop();
      ro.disconnect();
      io.disconnect();
      themeObs.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, [opts.stillAt, paused]);

  return ref;
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (k: number) => k * k * (3 - 2 * k);

/** Linear interpolation across a list of [r,g,b] stops, k in 0..1. */
export function ramp(stops: [number, number, number][], k: number): string {
  const x = clamp(k) * (stops.length - 1);
  const i = Math.min(Math.floor(x), stops.length - 2);
  const f = x - i;
  const a = stops[i];
  const b = stops[i + 1];
  return `rgb(${Math.round(lerp(a[0], b[0], f))},${Math.round(lerp(a[1], b[1], f))},${Math.round(lerp(a[2], b[2], f))})`;
}

/** Cheap smooth 2D value noise (deterministic). */
export function noise2(x: number, y: number): number {
  const hash = (i: number, j: number) => {
    const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = smooth(x - xi);
  const yf = smooth(y - yi);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
}
