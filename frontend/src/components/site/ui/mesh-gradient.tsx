"use client";

import { useEffect, useRef } from "react";

import { cn } from "@utils";

import type { SilkColors } from "./mesh-gradient-engine";

// Forge colors for the silk: cream, warm white, amber, and a hint of ember.
const FORGE_SILK: SilkColors = {
  base: [0.985, 0.955, 0.885],
  light: [1, 0.995, 0.975],
  warm: [1, 0.86, 0.6],
  accent: [0.99, 0.72, 0.58],
};

// Start partway into the flow, so the first frame already has its shape.
const START = 30;

/**
 * An animated mesh gradient: flowing silk in the forge colors behind a hero.
 * A small liquid simulation bends the silk, so it moves like fabric in water.
 * It pauses when it is off screen or the tab is hidden, draws at 30 frames a
 * second on phones, and shows one still frame when motion is reduced. Without
 * WebGL the canvas stays clear, and the glow behind it shows instead.
 */
export function MeshGradient({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;

    let cancelled = false;
    let cleanup = () => {};

    // three.js loads only in the browser, after the page is ready.
    void import("./mesh-gradient-engine").then(({ createMeshGradient }) => {
      if (cancelled) return;
      let engine: ReturnType<typeof createMeshGradient>;
      try {
        engine = createMeshGradient(element, FORGE_SILK);
      } catch {
        return;
      }

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const frameGap = matchMedia("(max-width: 768px)").matches ? 1000 / 30 : 0;
      const begin = performance.now();
      const seconds = () => START + (performance.now() - begin) / 1000;

      let frame = 0;
      let last = 0;
      let visible = false;

      const loop = (now: number) => {
        frame = requestAnimationFrame(loop);
        if (now - last < frameGap) return;
        last = now;
        engine.draw(seconds());
      };
      const start = () => {
        if (still || frame || !visible || document.hidden) return;
        frame = requestAnimationFrame(loop);
      };
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };
      const show = () => {
        engine.resize(element.clientWidth, element.clientHeight);
        // Let the liquid settle first, so the frame shown is never a blank start.
        engine.settle(seconds(), 90);
        engine.draw(seconds());
        element.dataset.ready = "";
      };

      const resize = new ResizeObserver(show);
      resize.observe(element);
      const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      });
      view.observe(element);
      const onVisibility = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVisibility);
      element.addEventListener("webglcontextlost", stop);

      cleanup = () => {
        stop();
        resize.disconnect();
        view.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        element.removeEventListener("webglcontextlost", stop);
        engine.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 opacity-0 transition-opacity duration-1000 data-ready:opacity-100",
        className,
      )}
    />
  );
}
