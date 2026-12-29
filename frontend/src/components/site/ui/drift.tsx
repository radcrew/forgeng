import { cn } from "@utils";

export type DriftShape = "ring" | "bar" | "rivet" | "disc";

interface DriftProps {
  shape: DriftShape;
  /** The width in rem. */
  size: number;
  /** `far` is smaller in feel: more blur and more see-through. */
  depth?: "near" | "far";
  /** Starts the slow drift at a different point, so shapes never move together. */
  delay?: number;
  className?: string;
}

/**
 * A simple forged shape that drifts slowly behind a section, like steel far
 * back in a workshop. It is soft, see-through, and never covers the text.
 * The outer span places it, and the inner span draws and moves it.
 */
export function Drift({ shape, size, depth = "near", delay = 0, className }: DriftProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 hidden md:block",
        depth === "far" ? "opacity-40 blur-[5px]" : "opacity-70 blur-[1.5px]",
        className,
      )}
      style={{ width: `${size}rem` }}
    >
      <span className={`s-drift s-drift-${shape}`} style={{ animationDelay: `${-delay}s` }} />
    </span>
  );
}
