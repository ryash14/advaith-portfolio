"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

type Props = { location: [number, number]; others?: [number, number][] };

/** Dotted globe centred on a location; drag to rotate. Static under reduced motion. */
export function Globe({ location, others = [] }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dark = () => document.documentElement.dataset.theme === "dark";

    // cobe faces longitude L at phi = π − (L − π/2).
    const baseLon = location[1];
    let phi = Math.PI - ((baseLon * Math.PI) / 180 - Math.PI / 2);
    const theta = 0.28;
    let drag: number | null = null;
    let dragOffset = 0;
    let velocity = 0;
    let raf = 0;
    let width = canvas.offsetWidth;

    const colours = () =>
      dark()
        ? { dark: 1, base: [0.3, 0.32, 0.36] as [number, number, number], glow: [0.08, 0.09, 0.11] as [number, number, number], bright: 4 }
        : { dark: 0, base: [0.94, 0.94, 0.93] as [number, number, number], glow: [0.98, 0.98, 0.97] as [number, number, number], bright: 1.4 };

    const c = colours();
    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 1.5),
      width: width * 2,
      height: width * 2,
      phi,
      theta,
      dark: c.dark,
      diffuse: 1.2,
      mapSamples: 12000,
      mapBrightness: c.bright,
      baseColor: c.base,
      markerColor: [0.14, 0.31, 0.83],
      glowColor: c.glow,
      markers: [
        { location, size: 0.08 },
        ...others.map((o) => ({ location: o, size: 0.04 })),
      ],
      arcs: others.map((o) => ({ from: location, to: o })),
      arcColor: [0.14, 0.31, 0.83],
      arcWidth: 0.6,
      arcHeight: 0.25,
    });

    let running = false;
    const frame = () => {
      if (drag === null && !reduce) phi += 0.0025;
      phi += velocity;
      velocity *= 0.92;
      globe.update({ phi: phi + dragOffset, width: width * 2, height: width * 2 });
      if (running) raf = requestAnimationFrame(frame);
    };
    // Render only while the globe is on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(frame);
      } else if (!e.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    canvas.style.opacity = "1";

    const onDown = (e: PointerEvent) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (drag === null) return;
      const dx = e.clientX - drag;
      drag = e.clientX;
      dragOffset += dx / 200;
      velocity = dx / 4000;
    };
    const onUp = () => {
      drag = null;
      canvas.style.cursor = "grab";
    };
    const onResize = () => (width = canvas.offsetWidth);
    const themeObs = new MutationObserver(() => {
      const t = colours();
      globe.update({ dark: t.dark, baseColor: t.base, glowColor: t.glow, mapBrightness: t.bright });
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      globe.destroy();
      themeObs.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
    };
  }, [location, others]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ width: "100%", aspectRatio: "1", cursor: "grab", opacity: 0, transition: "opacity 1s ease", touchAction: "pan-y" }}
    />
  );
}
