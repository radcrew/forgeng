import type { BadgeShape, BadgeTone } from "@constants/site";
import { cn } from "@utils";

// Light and dark stop of each badge color, from the top left to the bottom
// right. Gold and silver are light, so their text is ink instead of white.
const TONES: Record<BadgeTone, { from: string; to: string; ink: boolean }> = {
  navy: { from: "#3a66f0", to: "#18287a", ink: false },
  gold: { from: "#ffe08a", to: "#c98a12", ink: true },
  teal: { from: "#5fdcc0", to: "#0d6e5c", ink: false },
  ember: { from: "#ff9a62", to: "#a8360a", ink: false },
  violet: { from: "#b09aff", to: "#4f31b8", ink: false },
  silver: { from: "#f3f5f8", to: "#8d98a6", ink: true },
};

const gradientId = (tone: BadgeTone) => `s-badge-${tone}`;

/** A scalloped seal edge: points that step in and out around a circle. */
const SEAL_POINTS = Array.from({ length: 48 }, (_, index) => {
  const angle = (index / 48) * Math.PI * 2;
  const radius = index % 2 === 0 ? 56 : 50;
  return `${(60 + radius * Math.sin(angle)).toFixed(1)},${(66 - radius * Math.cos(angle)).toFixed(1)}`;
}).join(" ");

/** How an outline is painted. Every SVG shape accepts these. */
interface Paint {
  fill: string;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
}

/** The outline of each shape, in a 120 by 140 box. */
function Outline({ shape, ...paint }: { shape: BadgeShape } & Paint) {
  switch (shape) {
    case "hex":
      return <polygon points="60,4 114,35 114,101 60,132 6,101 6,35" {...paint} />;
    case "shield":
      return <path d="M60 4 L112 18 V68 C112 102 88 124 60 136 C32 124 8 102 8 68 V18 Z" {...paint} />;
    case "medal":
      return <circle cx="60" cy="56" r="50" {...paint} />;
    case "seal":
      return <polygon points={SEAL_POINTS} {...paint} />;
  }
}

/**
 * The color fills that every badge on the page points to. Render it once,
 * before the badges, so each gradient has a single id on the page.
 */
export function BadgeGradients() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {(Object.keys(TONES) as BadgeTone[]).map((tone) => (
          <linearGradient key={tone} id={gradientId(tone)} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={TONES[tone].from} />
            <stop offset="100%" stopColor={TONES[tone].to} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}

interface AwardBadgeProps {
  shape: BadgeShape;
  tone: BadgeTone;
  /** The small line on top, such as the issuer. */
  top: string;
  /** The main line, such as the credential name. */
  title: string;
  className?: string;
}

/**
 * A credential drawn as an award badge: a hexagon, a shield, a medal with a
 * ribbon, or a round seal. Only text is shown, never another company's logo.
 */
export function AwardBadge({ shape, tone, top, title, className }: AwardBadgeProps) {
  const fill = `url(#${gradientId(tone)})`;

  return (
    <div className={cn("relative aspect-[6/7] w-32 sm:w-36", className)}>
      <svg viewBox="0 0 120 140" aria-hidden="true" className="absolute inset-0 h-full w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.35)]">
        {shape === "medal" && (
          <>
            <polygon points="36,92 26,136 42,128 52,138 58,100" fill={TONES[tone].to} />
            <polygon points="84,92 94,136 78,128 68,138 62,100" fill={TONES[tone].to} />
          </>
        )}
        <Outline shape={shape} fill={fill} />
        {/* A thin inner line, like the pressed edge of a real badge. */}
        <g transform="translate(60 66) scale(0.86) translate(-60 -66)">
          <Outline shape={shape} fill="none" stroke="white" strokeOpacity={0.45} strokeWidth={1.5} />
        </g>
      </svg>
      <div
        className={cn(
          "relative flex h-full flex-col items-center justify-center px-5 text-center",
          shape === "medal" ? "pb-[22%]" : "pb-[6%]",
          TONES[tone].ink ? "text-ink" : "text-white",
        )}
      >
        <span className="text-[0.625rem] font-bold tracking-[0.14em] uppercase opacity-80">{top}</span>
        <span className="mt-1 text-xs leading-tight font-semibold">{title}</span>
      </div>
    </div>
  );
}
