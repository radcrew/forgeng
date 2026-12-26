"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import type { Logo } from "@constants/site";
import { cn } from "@utils";

interface LogoStripProps {
  /** A short line above the strip, for example "The tools students ship with". */
  label?: string;
  items: Logo[];
  className?: string;
}

/**
 * Logos that scroll past in an endless loop, each in its brand color with its
 * name beside it. The list is drawn twice for the loop; the copy is hidden
 * from screen readers so each name is read once. It pauses on hover, and a
 * small button pauses it for touch and keyboard users. With reduced motion
 * the strip stands still and scrolls by hand.
 */
export function LogoStrip({ label, items, className }: LogoStripProps) {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
      {items.map((logo) => (
        <li key={logo.name} className="flex items-center gap-3 whitespace-nowrap">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8">
            <path d={logo.path} fill={logo.color} />
          </svg>
          <span className="u-title text-lg text-ink sm:text-xl">{logo.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={className}>
      {label && (
        <p className="text-center text-xs font-semibold tracking-[0.18em] text-steel uppercase">{label}</p>
      )}
      <div className={cn("flex items-center gap-3", label && "mt-8")}>
        <div data-paused={paused || undefined} className="s-marquee-mask min-w-0 flex-1 overflow-hidden">
          <div className="s-marquee flex w-max">
            {row(false)}
            {row(true)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play the logos" : "Pause the logos"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink ring-1 ring-line transition-colors hover:bg-white motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
