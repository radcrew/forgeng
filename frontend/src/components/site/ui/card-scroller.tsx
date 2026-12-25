"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@utils";

interface CardScrollerProps {
  /** Names the row for screen readers, for example "Top students". */
  label: string;
  /** Tailwind width classes for each card, so the next card peeks in. */
  itemClassName?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * A row of cards that scrolls sideways, by touch, trackpad, or the arrow
 * buttons. Each card snaps into place. An arrow is disabled at its end.
 */
export function CardScroller({
  label,
  itemClassName = "w-[82%] sm:w-[46%] lg:w-[31%]",
  className,
  children,
}: CardScrollerProps) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [canBack, setCanBack] = useState(false);
  const [canForward, setCanForward] = useState(false);

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setCanBack(row.scrollLeft > 4);
    setCanForward(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };

  const arrow = "flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-ink/15";

  return (
    <div className={className}>
      <ul
        ref={rowRef}
        onScroll={update}
        aria-label={label}
        className="s-scroller -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {Children.map(children, (child) => (
          <li className={cn("shrink-0 snap-start", itemClassName)}>{child}</li>
        ))}
      </ul>
      <div className="mt-8 flex justify-end gap-3">
        <button type="button" onClick={() => move(-1)} disabled={!canBack} aria-label="Scroll back" className={arrow}>
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => move(1)} disabled={!canForward} aria-label="Scroll forward" className={arrow}>
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
