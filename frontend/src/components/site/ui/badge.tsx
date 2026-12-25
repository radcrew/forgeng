import { cn } from "@utils";

interface BadgeProps {
  /** Adds a pulsing dot, for live news such as "Applications open". */
  live?: boolean;
  tone?: "light" | "ink";
  className?: string;
  children: React.ReactNode;
}

/** A small rounded label above a headline or on a card. */
export function Badge({ live, tone = "light", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase",
        tone === "ink"
          ? "bg-white/10 text-white/80"
          : "border border-line bg-white/80 text-graphite",
        className,
      )}
    >
      {live && (
        <span aria-hidden="true" className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forge opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-forge" />
        </span>
      )}
      {children}
    </span>
  );
}
