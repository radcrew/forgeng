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
    // A joined panel sets the space above the next section, so the pair sits close.
    <Section id={id} className={cn("scroll-mt-24", joined && "[&+section]:pt-5", className)}>
      <Container size="wide">{children}</Container>
    </Section>
  );
}

/** The heading at the top of a panel, with a step label when the page is a sequence of parts. */
export function PanelHeading({ eyebrow, title, className }: { eyebrow?: string; title: string; className?: string }) {
  return (
    <>
      {eyebrow && <p className="s-eyebrow text-ink">{eyebrow}</p>}
      <h2 className={cn("u-display s-h2 text-ink", eyebrow && "mt-6", className)}>{title}</h2>
    </>
  );
}
