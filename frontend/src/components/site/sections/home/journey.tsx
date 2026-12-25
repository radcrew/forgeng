import { ArrowRight, HeartHandshake } from "lucide-react";

import { Accent, ButtonLink, Container, Section, SectionHeading } from "@components/site/ui";
import { JOURNEY } from "@constants/site";

/**
 * The path as one diagram: four steps, each with what you have at the end of
 * it, and a band below that closes the circle with giving back.
 */
export function Journey() {
  return (
    <Section id="how-it-works">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From your first application to your <Accent>first job.</Accent>
              </>
            }
          />
          <ButtonLink href="/program" variant="outline" arrow className="self-start lg:self-auto">
            See the full program
          </ButtonLink>
        </div>

        <div className="mt-14 rounded-[2rem] border border-line bg-white p-3 shadow-[0_30px_60px_-40px_rgba(11,12,14,0.35)] sm:p-4">
          <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {JOURNEY.map((step, index) => (
              <li key={step.title} className="relative flex flex-col rounded-3xl bg-cream p-6 sm:p-7">
                <span className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
                    {index + 1}
                  </span>
                  {index < JOURNEY.length - 1 && (
                    <ArrowRight aria-hidden="true" className="hidden h-5 w-5 text-steel xl:block" />
                  )}
                </span>
                <h3 className="u-title mt-6 text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-graphite">{step.text}</p>
                <p className="mt-6 rounded-2xl border border-dashed border-forge/40 bg-white px-4 py-3 text-sm">
                  <span className="block text-xs font-semibold tracking-wider text-forge-deep uppercase">
                    You get
                  </span>
                  <span className="mt-1 block font-medium text-ink">{step.outcome}</span>
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-3 flex flex-col gap-4 rounded-3xl bg-ink p-6 text-paper sm:flex-row sm:items-center sm:p-7">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forge text-ink">
              <HeartHandshake aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="text-lg leading-relaxed">
              <span className="font-semibold">Then you give back.</span>{" "}
              <span className="text-white/70">
                Graduates support the next cohort, so the forge keeps running for the people who
                come after them.
              </span>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
