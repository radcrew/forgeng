"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@utils";

interface AutoTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface AutoTabsProps {
  label: string;
  tabs: AutoTab[];
  /** How long each tab stays, in seconds, before the next one plays. */
  seconds?: number;
  className?: string;
}

/**
 * Tabs that play by themselves, like a slow slideshow. A bar inside the
 * active tab fills up to show when the next tab comes. They pause while the
 * pointer or keyboard focus is on them, and a visible button pauses or plays
 * them for everyone, including screen reader users. Picking a tab stops them
 * for good. With reduced motion the bar does not move, so nothing plays.
 *
 * Every panel sits in the same grid cell, so the tallest one sets the height
 * and the page below never jumps when the tab changes.
 */
export function AutoTabs({ label, tabs, seconds = 6, className }: AutoTabsProps) {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (index: number, focus = false) => {
    setStopped(true);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  // Arrow keys move between tabs, and Home and End jump to the ends, as in any tab list.
  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = tabs.length - 1;
    const next: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    choose(next[event.key], true);
  };

  return (
    <div
      className={className}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-start gap-2">
        <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-1 flex-wrap gap-2">
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${tab.id}-tab`}
                aria-selected={selected}
                aria-controls={`${tab.id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(index)}
                className={cn(
                  "relative overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold ring-1 transition-colors",
                  selected ? "bg-ink text-paper ring-ink" : "bg-white/70 text-ink ring-white hover:bg-white",
                )}
              >
                {tab.label}
                {selected && !stopped && (
                  <span
                    aria-hidden="true"
                    key={tab.id}
                    className="s-autotab-bar absolute inset-x-0 bottom-0 h-[3px] origin-left bg-forge"
                    style={{ animationDuration: `${seconds}s`, animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={() => setActive((index + 1) % tabs.length)}
                  />
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setStopped(!stopped)}
          aria-label={stopped ? `Play ${label.toLowerCase()}` : `Pause ${label.toLowerCase()}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink ring-1 ring-white transition-colors hover:bg-white"
        >
          {stopped ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      </div>

      <div className="mt-6 grid">
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`${tab.id}-panel`}
            aria-labelledby={`${tab.id}-tab`}
            // A hidden panel keeps its space but is invisible, so screen readers and the Tab key skip it.
            className={cn("[grid-area:1/1]", index === active ? "u-rise" : "invisible")}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
