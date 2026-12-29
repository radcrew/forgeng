import { Accent, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { INTERVIEW_ROUNDS } from "@constants/site";

/** The usual interview rounds as one track, each with how students practice it. */
export function HuntInterviews() {
  return (
    <Section id="interviews" className="isolate scroll-mt-24">
      <Drift shape="rivet" size={3} delay={4} className="top-24 right-[10%]" />

      <Container>
        <SectionHeading
          eyebrow="3 · The interviews"
          title={
            <>
              Five rounds. You practice <Accent>every one.</Accent>
            </>
          }
          intro="Most companies interview in the same few rounds. You practice each one with working engineers before the real thing."
        />

        <ol className="relative mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 sm:max-lg:[&>li:last-of-type:nth-of-type(odd)]:col-span-2">
          <span aria-hidden="true" className="absolute top-[1.15rem] right-[10%] left-[10%] hidden h-px bg-line lg:block" />
          {INTERVIEW_ROUNDS.map((round, index) => (
            <li key={round.title} className="relative flex flex-col">
              <span className="u-nums relative mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper lg:mx-0 lg:ml-6">
                {index + 1}
              </span>
              <div className="mt-4 flex flex-1 flex-col rounded-[1.75rem] bg-white/80 p-6 ring-1 ring-white">
                <h3 className="u-title text-xl text-ink">{round.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite">{round.text}</p>
                <p className="mt-6 self-start rounded-full bg-sand px-3 py-1.5 text-xs font-semibold text-ink">
                  {round.practice}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
