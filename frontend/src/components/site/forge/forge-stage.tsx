"use client";

import { useEffect, useRef } from "react";

import { Container } from "@components/site/ui";
import { FORGE_STEPS } from "@constants/site";

/**
 * The forge in the home page hero. The section is several screens tall, and
 * its dark panel stays pinned while the visitor scrolls, so the scroll drives
 * the forge: heat, hammer, quench, and pass on.
 *
 * three.js loads only in the browser, after the page is ready. People who ask
 * for less motion see the finished mark and all four steps, with no pinning.
 * If the browser cannot draw WebGL, the panel shows the steps only.
 */
export function ForgeStage() {
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;
    const off = () => {
      if (stage.current) stage.current.dataset.forge = "off";
    };
    // A landscape phone is too short for the pinned forge, so it shows the steps only.
    if (window.matchMedia("(max-height: 31.25rem)").matches) {
      off();
      return;
    }
    import("./forge-engine")
      .then(({ createForge }) => {
        const root = stage.current;
        if (cancelled || !root || !canvas.current) return;
        const forge = createForge(root, canvas.current, Array.from(root.querySelectorAll<HTMLElement>("[data-forge-step]")));
        if (forge) destroy = forge.destroy;
        else off();
      })
      // If the 3D code cannot load, the panel shows the steps only, as without WebGL.
      .catch(off);
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return (
    <section
      ref={stage}
      aria-labelledby="forge-title"
      className="group/forge relative h-[280vh] motion-reduce:h-auto data-[forge=off]:h-auto"
    >
      <div className="sticky top-0 flex h-svh flex-col pt-24 pb-4 motion-reduce:static motion-reduce:h-[44rem] group-data-[forge=off]/forge:static group-data-[forge=off]/forge:h-auto sm:pb-6">
        <Container size="wide" className="flex min-h-0 flex-1 flex-col">
          <div className="s-forge relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2.25rem] px-5 pt-6 pb-5 text-paper shadow-[0_40px_80px_-40px_rgba(11,12,14,0.6)] sm:px-10 sm:pt-9 sm:pb-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="s-eyebrow text-white/55">From raw to forged</p>
                <h2 id="forge-title" className="u-title mt-2 text-xl sm:text-2xl">
                  How an engineer is forged
                </h2>
              </div>
              <p aria-hidden="true" className="s-forge-hint hidden text-sm text-white/55 sm:block">
                Scroll to strike
              </p>
            </div>

            <canvas
              ref={canvas}
              aria-hidden="true"
              className="min-h-0 w-full flex-1 group-data-[forge=off]/forge:hidden"
            />

            <ol className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/10 pt-5 md:grid-cols-4 md:gap-6">
              {FORGE_STEPS.map((step, index) => (
                <li key={step.name} data-forge-step="" className="group/step">
                  <p className="flex items-baseline gap-2">
                    <span className="text-xs font-semibold text-white/45 transition-colors duration-500 group-data-[on=true]/step:text-forge">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="u-title text-lg text-white transition-colors duration-500 group-data-[on=false]/step:text-white/45 sm:text-xl">
                      {step.name}
                    </span>
                  </p>
                  <p className="mt-1 text-sm leading-snug text-white/70 transition-colors duration-500 group-data-[on=false]/step:text-white/45">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  );
}
