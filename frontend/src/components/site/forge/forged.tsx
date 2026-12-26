import { cn } from "@utils";

import type { ForgedKind } from "./shapes";

interface ForgedProps {
  kind: ForgedKind;
  /** The largest side in rem on wide screens. It shrinks on smaller screens. */
  size: number;
  /** Position classes, for example `-right-10 top-20`. */
  className?: string;
}

/**
 * The place for a special forged object, the mark or the anvil. This renders
 * only an empty box. ForgedScene draws the object over it in 3D, arriving hot
 * and cooling to steel blue. The box is hidden on phones, where an object
 * would cover the text, and the scene then draws nothing for it.
 */
export function Forged({ kind, size, className }: ForgedProps) {
  return (
    <span
      aria-hidden="true"
      data-forged={kind}
      style={{ width: `calc(${size}rem * var(--k))`, height: `calc(${size}rem * var(--k))` }}
      className={cn("s-forged pointer-events-none absolute hidden md:block", className)}
    />
  );
}
