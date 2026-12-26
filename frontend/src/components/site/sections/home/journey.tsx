import { HeartHandshake } from "lucide-react";

import { Accent, ButtonLink, Container, PhotoFrame, Section, SectionHeading } from "@components/site/ui";
import { JOURNEY } from "@constants/site";

// One color per step, written out in full so Tailwind can see the classes.
const PANELS = ["bg-panel-amber", "bg-panel-teal", "bg-panel-rose", "bg-panel-sky"];

/**
 * The path as four numbered panels. On wide screens each panel sticks a little
 * lower than the one before, so they stack up as the page scrolls and every
 * step number stays in view. A dark band closes the circle with giving back.
 */
export function Journey() {
  return (
    <Section id="how-it-works">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={
            <>
              From your first application to your <Accent>first job.</Accent>
            </>
          }
          intro="Four steps, fully funded from start to finish."
        />

        <ol className="mt-14 space-y-6 lg:space-y-10">
          {JOURNEY.map((step, index) => (
            <li
              key={step.title}
              className={`rounded-[2rem] p-6 shadow-[0_-12px_40px_-24px_rgba(11,12,14,0.35)] sm:p-10 lg:sticky ${PANELS[index]}`}
              style={{ top: `calc(6.5rem + ${index * 3.5}rem)` }}
            >
              <h3 className="s-eyebrow text-ink">
                <span className="u-nums mr-3">{String(index + 1).padStart(2, "0")}</span>
                {step.title}
              </h3>
              <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-12">
                <div>
                  <p className="u-display text-3xl leading-tight text-ink sm:text-4xl">{step.text}</p>
                  <p className="mt-6 inline-flex flex-col rounded-2xl bg-white/45 px-5 py-3">
                    <span className="s-eyebrow text-ink/60">You get</span>
                    <span className="mt-1 font-semibold text-ink">{step.outcome}</span>
                  </p>
                </div>
                <PhotoFrame
                  photo={step.photo}
                  aspect="aspect-[16/10]"
                  sizes="(min-width: 1024px) 45vw, 90vw"
                />
              </div>
            </li>
          ))}
        </ol>

        <div className="s-on-dark mt-6 flex flex-col gap-6 rounded-[2rem] bg-ink p-6 text-paper sm:p-10 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forge text-ink">
              <HeartHandshake aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="max-w-2xl text-lg leading-relaxed">
              <span className="font-semibold">Then you give back.</span>{" "}
              <span className="text-white/70">
                Graduates support the next cohort, so the forge keeps running for the people who
                come after them.
              </span>
            </p>
          </div>
          <ButtonLink href="/program" variant="light" arrow className="self-start lg:self-auto">
            See the full program
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
