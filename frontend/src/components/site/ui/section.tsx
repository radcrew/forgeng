import { cn } from "@utils";

interface SectionProps {
  id?: string;
  /** For the content a page hero introduces, such as a list: a smaller gap below the hero. */
  tight?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * One band of a page. Every section has space above it and none below, so
 * the gap between two sections is always the same: the one rhythm of the
 * site. The page itself adds the same gap before the footer.
 */
export function Section({ id, tight, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative bg-cream text-ink",
        tight ? "pt-10 sm:pt-12 lg:pt-16" : "pt-24 sm:pt-28 lg:pt-40",
        className,
      )}
    >
      {children}
    </section>
  );
}
