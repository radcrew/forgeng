import { ArrowDown, ArrowRight, Radar } from "lucide-react";

import { Accent, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { BUSINESS_CHAIN, PRODUCTION_HABITS } from "@constants/site";

/**
 * Business and production thinking: how one change travels to a business
 * result, beside the habits of an engineer who watches the live product.
 */
export function MindBusiness() {
  return (
    <Section className="isolate">
      <Drift shape="ring" size={9} depth="far" delay={4} className="top-20 right-[7%]" />

      <Container>
        <SectionHeading
          eyebrow="3 · Business and production"
          title={
            <>
              Every task has a <Accent>why.</Accent>
            </>
          }
          intro="Code is not the goal. The goal is a product that works for real users and for the business. Engineers who see that chain get trusted with bigger work."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <ol className="grid gap-2 md:grid-cols-3 md:gap-8">
            {BUSINESS_CHAIN.map((link, index) => (
              <li key={link.label} className="relative flex flex-col rounded-[1.75rem] bg-white/85 p-6 ring-1 ring-white">
                <p className="s-eyebrow text-forge-deep">{link.label}</p>
                <p className="u-title mt-6 text-2xl leading-snug text-ink">{link.text}</p>
                {index < BUSINESS_CHAIN.length - 1 && (
                  <>
                    <ArrowRight aria-hidden="true" className="absolute top-1/2 -right-6 hidden h-4 w-4 -translate-y-1/2 text-ink/40 md:block" />
                    <ArrowDown aria-hidden="true" className="absolute -bottom-4 left-1/2 z-10 h-4 w-4 -translate-x-1/2 text-ink/40 md:hidden" />
                  </>
                )}
              </li>
            ))}
          </ol>

          <div className="rounded-[1.75rem] bg-ink p-6 text-paper sm:p-7">
            <p className="flex items-center gap-2 font-semibold">
              <Radar aria-hidden="true" className="h-4 w-4 text-forge" />
              Thinking in production
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm text-white/80">
              {PRODUCTION_HABITS.map((habit) => (
                <li key={habit} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forge" />
                  {habit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
