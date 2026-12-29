"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import type { ForgedEngine } from "./forged-engine";

/**
 * The see-through canvas the forged objects are drawn on. It covers the
 * screen above the page and below the header, and it lets every click pass
 * through. three.js loads only in the browser, after the page is ready, and
 * only on screens wide enough to show the objects. Below the `md` width every
 * object is hidden, so phones never download it or run its drawing loop.
 */
export function ForgedScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ForgedEngine | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    const wide = window.matchMedia("(min-width: 48rem)");
    const start = () => {
      if (!wide.matches) return;
      wide.removeEventListener("change", start);
      void import("./forged-engine").then(({ createForgedEngine }) => {
        if (cancelled || !canvas.current) return;
        engine.current = createForgedEngine(canvas.current);
        engine.current?.scan();
      });
    };
    // A window that starts narrow loads the engine once it is widened.
    wide.addEventListener("change", start);
    start();
    return () => {
      cancelled = true;
      wide.removeEventListener("change", start);
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  // Each page has its own objects, so look for them again after a navigation.
  useEffect(() => {
    engine.current?.scan();
  }, [pathname]);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-40 h-full w-full" />;
}
