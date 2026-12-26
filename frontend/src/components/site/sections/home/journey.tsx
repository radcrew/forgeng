import { Check } from "lucide-react";

import { Accent, ButtonLink, Container, Drift, Glow, PhotoFrame, Section, SectionHeading } from "@components/site/ui";
import { JOURNEY } from "@constants/site";

// One color per step, written out in full so Tailwind can see the classes.
const PANELS = ["bg-panel-amber", "bg-panel-teal", "bg-panel-rose", "bg-panel-sky"];

/**
 * The forging process as four large numbered panels that use almost the
 * whole width of the screen, with a big photo in each. On wide, tall screens
 * each panel sticks a little lower than the one before, so they stack up as
 * the page scrolls and every step number stays in view. A panel is never
 * taller than the space left on screen, so it is never cut off at the bottom.
 * On short screens they scroll normally.
 */
export function Journey() {
  return (
    <Section id="how-it-works" className="isolate">
      <Glow color="amber" className="top-[30%] -right-40 h-[36rem] w-[36rem]" />
      <Drift shape="bar" size={13} delay={3} className="top-20 left-[6%]" />
      <Drift shape="rivet" size={3} depth="far" delay={9} className="top-44 right-[10%]" />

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
      </Container>

      <Container size="wide" className="mt-14">
        <ol className="space-y-4 lg:space-y-8">
          {JOURNEY.map((step, index) => (
            <li
              key={step.title}
              className={`flex flex-col rounded-[2rem] p-5 shadow-[0_-12px_40px_-24px_rgba(11,12,14,0.35)] sm:p-8 lg:min-h-[min(52rem,calc(100svh-10rem))] lg:rounded-[2.5rem] lg:px-14 lg:py-12 [@media(min-width:64rem)_and_(min-height:50rem)]:sticky ${PANELS[index]}`}
              style={{ top: `calc(6.5rem + ${index * 1.5}rem)` }}
            >
              <h3 className="s-eyebrow text-ink">
                <span className="u-nums mr-3">{String(index + 1).padStart(2, "0")}</span>
                {step.title}
              </h3>
              <div className="mt-5 grid gap-6 sm:mt-6 lg:my-auto lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16 lg:pt-6">
                <div className="order-2 lg:order-1">
                  <p className="u-display text-[1.75rem] leading-tight text-ink sm:text-4xl xl:text-[2.75rem]">{step.text}</p>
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
                  sizes="(min-width: 1440px) 800px, (min-width: 1024px) 58vw, 94vw"
                  className="order-1 lg:order-2 lg:rounded-[1.75rem]"
                />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
