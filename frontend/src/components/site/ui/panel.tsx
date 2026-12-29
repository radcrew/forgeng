import type { PanelColor } from "@constants/site";
import { cn } from "@utils";

import { Container } from "./container";
import { Section } from "./section";

export const PANEL_COLORS: Record<PanelColor, string> = {
  amber: "bg-panel-amber",
  teal: "bg-panel-teal",
  rose: "bg-panel-rose",
  sky: "bg-panel-sky",
};

/** The look of a big colored panel: its color, rounded corners, and padding. */
export const panelStyles = (color: PanelColor) => cn("rounded-[2.5rem] p-6 sm:p-10 lg:p-14", PANEL_COLORS[color]);

interface PanelSectionProps {
  id?: string;
  /** Pulls the next panel close, so two panels read as a pair. */
  joined?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** A page band that holds one big panel, almost as wide as the screen. */
export function PanelSection({ id, joined, className, children }: PanelSectionProps) {
  return (
    <Section id={id} className={cn("scroll-mt-24 pt-0 sm:pt-0 lg:pt-0", joined && "pb-4 sm:pb-5 lg:pb-5", className)}>
      <Container size="wide">{children}</Container>
    </Section>
  );
}

/** The label and heading at the top of a panel. */
export function PanelHeading({ eyebrow, title, className }: { eyebrow: string; title: string; className?: string }) {
  return (
    <>
      <p className="s-eyebrow text-ink">{eyebrow}</p>
      <h2 className={cn("u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl", className)}>{title}</h2>
    </>
  );
}
