import { cn } from "@utils";

export type SectionTone = "cream" | "sand" | "white" | "ink";

const TONES: Record<SectionTone, string> = {
  cream: "bg-cream text-ink",
  sand: "bg-sand text-ink",
  white: "bg-white text-ink",
  ink: "s-on-dark bg-ink text-paper",
};

interface SectionProps {
  tone?: SectionTone;
  /** `tight` is for short bands such as a logo strip. */
  spacing?: "default" | "tight";
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/** One band of a page, with its background and vertical spacing. */
export function Section({
  tone = "cream",
  spacing = "default",
  id,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        TONES[tone],
        spacing === "tight" ? "py-12 sm:py-16" : "py-20 sm:py-24 lg:py-32",
        className,
      )}
    >
      {children}
    </section>
  );
}
