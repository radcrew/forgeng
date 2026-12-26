import { Check } from "lucide-react";

import { Accent, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { PIPELINE_STEPS } from "@constants/site";

/** The CI/CD pipeline every change passes through, drawn as one line of steps. */
export function TeamPipeline() {
  return (
    <Section className="isolate">
      <Drift shape="bar" size={11} depth="far" delay={3} className="top-20 right-[7%]" />

      <Container>
        <SectionHeading
          eyebrow="3 · CI/CD"
          title={
            <>
              Every change is checked. <Accent>Automatically.</Accent>
            </>
          }
          intro="When you push, a pipeline lints, tests, and builds your change, then gives the team a live link to try it. Nothing ships until it passes."
        />

        <ol className="relative mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <span aria-hidden="true" className="absolute top-6 right-[8%] left-[8%] hidden h-0.5 bg-[#2f9e6b]/40 lg:block" />
          {PIPELINE_STEPS.map((step, index) => {
            const last = index === PIPELINE_STEPS.length - 1;
            return (
              <li key={step.title} className="relative flex flex-col items-center text-center">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full ring-4 ring-cream ${
                    last ? "bg-forge text-ink" : "bg-[#2f9e6b] text-white"
                  }`}
                >
                  <Check aria-hidden="true" className="h-5 w-5" strokeWidth={3} />
                </span>
                <h3 className="u-title mt-4 text-lg text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-graphite">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
