import { Container } from "@components/site/ui";

interface LegalPageProps {
  title: string;
  /** Human-readable effective date, e.g. "June 6, 2026". */
  lastUpdated: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}

/** A legal document inside the public site's frame, which adds the header and footer. */
export function LegalPage({ title, lastUpdated, intro, children }: LegalPageProps) {
  return (
    <Container className="py-16 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <header className="mb-12 space-y-3">
          <h1 className="u-display text-4xl text-ink md:text-5xl">{title}</h1>
          <p className="text-sm text-graphite">Last updated {lastUpdated}</p>
          {intro ? <p className="leading-relaxed text-graphite">{intro}</p> : null}
        </header>

        <div className="space-y-10">{children}</div>
      </article>
    </Container>
  );
}

interface LegalSectionProps {
  heading: string;
  children: React.ReactNode;
}

export function LegalSection({ heading, children }: LegalSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="u-title text-xl text-ink">{heading}</h2>
      <div className="space-y-3 leading-relaxed text-graphite [&_a]:font-medium [&_a]:text-forge-deep [&_a:hover]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}
