import { cn } from "@utils";

type GlowColor = "forge" | "amber" | "teal" | "rose" | "sky";

const GLOWS: Record<GlowColor, string> = {
  forge: "bg-forge/20",
  amber: "bg-panel-amber/35",
  teal: "bg-panel-teal/25",
  rose: "bg-panel-rose/25",
  sky: "bg-panel-sky/25",
};

/**
 * A soft colored light behind a section. Glows cross the edges between
 * sections, so the page reads as one continuous surface.
 */
export function Glow({ color, className }: { color: GlowColor; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 rounded-full blur-[110px]", GLOWS[color], className)}
    />
  );
}
