import { Check } from "lucide-react";

import { Forged } from "@components/site/forge";
import { Accent, ButtonLink, Container, Glow, PhotoFrame, Section, SectionHeading } from "@components/site/ui";
import { JOURNEY } from "@constants/site";

// One color per step, written out in full so Tailwind can see the classes.
const PANELS = ["bg-panel-amber", "bg-panel-teal", "bg-panel-rose", "bg-panel-sky"];

/**
 * The forging process as four numbered panels. On wide, tall screens each
 * panel sticks a little lower than the one before, so they stack up as the
 * page scrolls and every step number stays in view. On short screens they
 * scroll normally, so no panel is ever cut off at the bottom.
 */
export function Journey() {
  return (
    <Section id="how-it-works">
      <Glow color="amber" className="top-[30%] -right-40 h-[36rem] w-[36rem]" />
      {/* The hammer: the work and the reviews that shape a student. */}
      <Forged kind="hammer" size={16} reverse className="top-4 left-[4%] md:hidden xl:block" />

      <Container>
        <div className="flex flex-col items-center gap-8 text-center">
          <SectionHeading
            align="center"
            eyebrow="The forging process"
            title={
              <>
                Four stages. One <Accent>engineer.</Accent>
              </>
            }
            intro="Every stage is fully funded, fully remote, and led by working engineers. This is exactly what happens, and what you walk away with."
          />
          <ButtonLink href="/program" variant="outline" arrow className="bg-white/70">
            See the full program
          </ButtonLink>
        </div>

        <ol className="mt-14 space-y-6 lg:space-y-10">
          {JOURNEY.map((step, index) => (
            <li
              key={step.title}
              className={`rounded-[2rem] p-5 shadow-[0_-12px_40px_-24px_rgba(11,12,14,0.35)] sm:p-8 lg:p-10 [@media(min-width:64rem)_and_(min-height:50rem)]:sticky ${PANELS[index]}`}
              style={{ top: `calc(6.5rem + ${index * 3}rem)` }}
            >
              <h3 className="s-eyebrow text-ink">
                <span className="u-nums mr-3">{String(index + 1).padStart(2, "0")}</span>
                {step.title}
              </h3>
              <div className="mt-5 grid gap-6 sm:mt-6 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-12">
                <div className="order-2 lg:order-1">
                  <p className="u-display text-[1.75rem] leading-tight text-ink sm:text-4xl">{step.text}</p>
                  <ul className="mt-6 grid gap-2.5">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-3 font-medium text-ink">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink/90 text-paper">
                          <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 inline-flex flex-col rounded-2xl bg-white/50 px-5 py-3">
                    <span className="s-eyebrow text-ink/60">You get</span>
                    <span className="mt-1 font-semibold text-ink">{step.outcome}</span>
                  </p>
                </div>
                <PhotoFrame
                  photo={step.photo}
                  aspect="aspect-[16/10]"
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 90vw"
                  className="order-1 lg:order-2"
                />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
