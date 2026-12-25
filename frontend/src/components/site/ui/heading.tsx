import { cn } from "@utils";

import { Badge } from "./badge";

/** The italic serif word in a headline, as in "They're forged." */
export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="s-accent">{children}</span>;
}

/** A key word set inside a soft peach pill, to make one idea stand out. */
export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-[0.35em] bg-glow box-decoration-clone px-[0.18em] text-ink">
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "ink";
  /** The page title uses h1. Every other heading uses h2. */
  level?: 1 | 2;
  className?: string;
}

/** The heading block at the top of a section: label, title, and intro. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  level = 2,
  className,
}: SectionHeadingProps) {
  const Title = level === 1 ? "h1" : "h2";
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && <Badge tone={tone}>{eyebrow}</Badge>}
      <Title
        className={cn(
          "u-display text-balance",
          eyebrow && "mt-6",
          level === 1
            ? "text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl"
            : "text-4xl leading-[1.05] sm:text-5xl lg:text-[3.5rem]",
          tone === "ink" ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </Title>
      {intro && (
        <p
          className={cn(
            "mt-6 text-lg leading-relaxed sm:text-xl",
            centered && "mx-auto",
            tone === "ink" ? "text-white/70" : "text-graphite",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
