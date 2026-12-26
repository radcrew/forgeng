import { cn } from "@utils";

const COLORS = {
  forge: "var(--color-forge)",
  amber: "var(--color-panel-amber)",
  teal: "var(--color-panel-teal)",
  rose: "var(--color-panel-rose)",
  sky: "var(--color-panel-sky)",
};

type ShapeColor = keyof typeof COLORS;
type ShapeKind = "cube" | "stairs" | "hex" | "sphere" | "ring";

/**
 * A length that grows with the screen. `--k` is set in globals.css: smaller
 * on tablets, full size on wide screens.
 */
const u = (rem: number) => `calc(${rem}rem * var(--k))`;

/** Mixes the shape color with white (above 0) or black (below 0). */
const tint = (amount: number) =>
  amount >= 0
    ? `color-mix(in oklab, var(--c) ${Math.round(100 - amount * 100)}%, white)`
    : `color-mix(in oklab, var(--c) ${Math.round(100 + amount * 100)}%, black)`;

interface Face {
  width: number;
  height: number;
  transform: string;
  background: string;
  clip?: string;
}

/** A face centered on the shape, then moved into place in 3D. */
function FaceEl({ width, height, transform, background, clip }: Face) {
  return (
    <span
      className="s-face"
      style={{
        width: u(width),
        height: u(height),
        margin: `${u(-height / 2)} 0 0 ${u(-width / 2)}`,
        transform,
        background,
        clipPath: clip,
      }}
    />
  );
}

/** The six faces of a box with its center at x, y, z. Lit from the top left. */
function boxFaces(w: number, h: number, d: number, x = 0, y = 0, z = 0): Face[] {
  const at = `translate3d(${u(x)}, ${u(y)}, ${u(z)})`;
  return [
    { width: w, height: h, transform: `${at} translateZ(${u(d / 2)})`, background: `linear-gradient(135deg, ${tint(0.18)}, var(--c))` },
    { width: w, height: h, transform: `${at} rotateY(180deg) translateZ(${u(d / 2)})`, background: tint(-0.3) },
    { width: d, height: h, transform: `${at} rotateY(90deg) translateZ(${u(w / 2)})`, background: `linear-gradient(135deg, ${tint(-0.22)}, ${tint(-0.36)})` },
    { width: d, height: h, transform: `${at} rotateY(-90deg) translateZ(${u(w / 2)})`, background: tint(0.12) },
    { width: w, height: d, transform: `${at} rotateX(90deg) translateZ(${u(h / 2)})`, background: tint(0.4) },
    { width: w, height: d, transform: `${at} rotateX(-90deg) translateZ(${u(h / 2)})`, background: tint(-0.45) },
  ];
}

/** A hexagon prism standing like a coin: two hexagon caps and six sides. */
function hexFaces(size: number): Face[] {
  const edge = size / 2;
  const apothem = (edge * Math.sqrt(3)) / 2;
  const depth = size * 0.32;
  const hexagon = "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)";
  const sides = Array.from({ length: 6 }, (_, index): Face => {
    const angle = 30 + index * 60;
    // How much this side faces the light, which comes from the top left.
    const light = Math.cos(((angle + 90 - 225) * Math.PI) / 180);
    return {
      width: edge,
      height: depth,
      transform: `rotateZ(${angle}deg) translateY(${u(apothem)}) rotateX(-90deg)`,
      background: tint(light * 0.3 - 0.15),
    };
  });
  return [
    ...sides,
    { width: apothem * 2, height: size, transform: `translateZ(${u(depth / 2)})`, background: `linear-gradient(135deg, ${tint(0.3)}, var(--c) 60%, ${tint(-0.12)})`, clip: hexagon },
    { width: apothem * 2, height: size, transform: `rotateY(180deg) translateZ(${u(depth / 2)})`, background: tint(-0.35), clip: hexagon },
  ];
}

function facesFor(kind: ShapeKind, size: number): Face[] {
  switch (kind) {
    case "cube":
      return boxFaces(size, size, size);
    case "stairs": {
      // Three blocks that climb up and to the right, like a staircase.
      const block = size / 3;
      return [
        ...boxFaces(block, block, block, -block / 2, block),
        ...boxFaces(block, block, block, 0, 0),
        ...boxFaces(block, block, block, block / 2, -block),
      ];
    }
    case "hex":
      return hexFaces(size);
    default:
      // Spheres and rings are one shaded element, drawn in globals.css.
      return [];
  }
}

interface ShapeProps {
  kind: ShapeKind;
  color: ShapeColor;
  /** The height in rem on wide screens. It shrinks on smaller screens. */
  size: number;
  /** Turns the other way while the page scrolls. */
  reverse?: boolean;
  /** Softly out of focus, so it reads as far away. */
  blur?: boolean;
  /** Position classes, for example `-right-10 top-20`. */
  className?: string;
}

/**
 * A large 3D shape at the edge of a section that turns and drifts as the page
 * scrolls. It is decoration only, so screen readers skip it. It is hidden on
 * phones, where it would cover the text.
 */
export function Shape({ kind, color, size, reverse, blur, className }: ShapeProps) {
  const width = kind === "stairs" ? (size * 2) / 3 : kind === "hex" ? (size * Math.sqrt(3)) / 2 : size;

  return (
    <span
      aria-hidden="true"
      style={{ width: u(width), height: u(size), "--c": COLORS[color] } as React.CSSProperties}
      className={cn(
        "s-shape pointer-events-none absolute hidden md:block",
        `s-shape-${kind}`,
        reverse && "s-shape-reverse",
        blur && "s-shape-blur",
        className,
      )}
    >
      <span className="s-shape-body block">
        {facesFor(kind, size).map((face, index) => (
          <FaceEl key={index} {...face} />
        ))}
      </span>
    </span>
  );
}

const GLOWS: Record<ShapeColor, string> = {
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
export function Glow({ color, className }: { color: ShapeColor; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 rounded-full blur-[110px]", GLOWS[color], className)}
    />
  );
}
