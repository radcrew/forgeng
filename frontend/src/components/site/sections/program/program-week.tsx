import { Accent, Container, Drift, SampleNote, Section, SectionHeading } from "@components/site/ui";
import { PROGRAM_WEEK } from "@constants/site";

/**
 * A normal week as one card with five days, split by thin lines. A thin line
 * of heat runs along the top, from cool on Monday to forge orange on Friday,
 * the day students show what they shipped.
 */
export function ProgramWeek() {
  return (
    <Section className="isolate pt-0 sm:pt-0 lg:pt-0">
      <Drift shape="ring" size={9} delay={5} className="right-[6%] -bottom-6" />

      <Container>
        <SectionHeading
          eyebrow="A week in the forge"
          title={
            <>
              Every week ends with something <Accent>shipped.</Accent>
            </>
          }
          intro="The rhythm stays the same from the first level to the last, so you always know what comes next."
        />
      </Container>

      <Container size="wide" className="mt-12">
        <ol className="relative grid gap-px overflow-hidden rounded-[2rem] bg-ink/10 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white lg:grid-cols-5">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-panel-sky via-panel-amber to-forge"
          />
          {PROGRAM_WEEK.map(({ day, title, text, icon: Icon }) => (
            <li key={day} className="bg-paper-warm p-7 sm:p-8">
              <p className="s-eyebrow text-ink/70">{day}</p>
              <span className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-paper">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="u-title mt-5 text-xl text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-graphite">{text}</p>
            </li>
          ))}
        </ol>
        <SampleNote className="mt-6">A sample week, until the first cohort starts</SampleNote>
      </Container>
    </Section>
  );
}
