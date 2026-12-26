import { Check } from "lucide-react";

import { Accent, AutoTabs, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { CLIENT_JOURNEY, CLIENT_RULES } from "@constants/site";

/** One step of the client journey: what to do, and three tips. */
function JourneyStep({ step, index }: { step: (typeof CLIENT_JOURNEY)[number]; index: number }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col justify-between gap-10 rounded-[2rem] bg-ink p-7 text-paper sm:p-10">
        <span className="u-nums text-sm font-semibold text-white/50">
          Step {index + 1} of {CLIENT_JOURNEY.length}
        </span>
        <p className="u-title text-3xl leading-snug sm:text-4xl">{step.text}</p>
      </div>
      <ul className="grid gap-2">
        {step.tips.map((tip) => (
          <li key={tip} className="flex items-center gap-4 rounded-[1.5rem] bg-white/85 p-5 font-medium text-ink ring-1 ring-white">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2f9e6b] text-white">
              <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
            </span>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The journey with one client, from the first call to the next job, as
 * tabs that play by themselves. The rules that keep clients close it.
 */
export function FreeJourney() {
  const tabs = CLIENT_JOURNEY.map((step, index) => ({
    id: `journey-${step.id}`,
    label: step.label,
    content: <JourneyStep step={step} index={index} />,
  }));

  return (
    <Section className="isolate">
      <Drift shape="disc" size={6} depth="far" delay={2} className="top-20 right-[8%]" />

      <Container>
        <SectionHeading
          eyebrow="Keeping clients"
          title={
            <>
              One client, from the first call to the <Accent>next job.</Accent>
            </>
          }
          intro="Winning a client is the start. Most freelance work comes from clients who come back, and from the people they tell."
        />
        <AutoTabs label="Client journey" tabs={tabs} seconds={7} className="mt-10" />
        <ul className="mt-10 flex flex-wrap gap-2 border-t border-line pt-8">
          {CLIENT_RULES.map((rule) => (
            <li key={rule} className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-ink ring-1 ring-white">
              {rule}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
