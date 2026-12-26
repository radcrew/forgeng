import { cn } from "@utils";

const COLORS = {
  forge: "var(--color-forge)",
  amber: "var(--color-panel-amber)",
  teal: "var(--color-panel-teal)",
  rose: "var(--color-panel-rose)",
  sky: "var(--color-panel-sky)",
};

// Width, height, and depth of each box, as parts of the size.
const BOXES = {
  cube: [1, 1, 1],
  slab: [1, 0.36, 1],
  pillar: [0.5, 1.2, 0.5],
};

type ShapeKind = keyof typeof BOXES | "sphere" | "ring";

interface ShapeProps {
  kind: ShapeKind;
  color: keyof typeof COLORS;
  /** The size in rem. */
  size: number;
  /** Turns the other way while the page scrolls. */
  reverse?: boolean;
  /** Position classes, for example `-right-10 top-20`. */
  className?: string;
}

/**
 * A 3D shape that sits at the edge of a section and turns as the page
 * scrolls. It is decoration only, so screen readers skip it, and it is hidden
 * below laptop width, where it would cover the text.
 */
export function Shape({ kind, color, size, reverse, className }: ShapeProps) {
  const [w, h, d] = kind === "sphere" || kind === "ring" ? [1, 1, 1] : BOXES[kind];
  const style = {
    "--w": `${size * w}rem`,
    "--h": `${size * h}rem`,
    "--d": `${size * d}rem`,
    "--c": COLORS[color],
  } as React.CSSProperties;

  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        "s-shape pointer-events-none absolute hidden lg:block",
        kind === "sphere" && "s-sphere",
        kind === "ring" && "s-ring",
        reverse && "s-shape-reverse",
        className,
      )}
    >
      <span className="s-shape-body block">
        {kind !== "sphere" &&
          kind !== "ring" &&
          ["front", "back", "left", "right", "top", "bottom"].map((face) => (
            <span key={face} className={`s-face s-face-${face}`} />
          ))}
      </span>
    </span>
  );
}
