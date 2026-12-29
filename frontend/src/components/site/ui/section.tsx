import { cn } from "@utils";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/** One band of a page, with its background and vertical spacing. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("relative bg-cream py-20 text-ink sm:py-24 lg:py-32", className)}>
      {children}
    </section>
  );
}
