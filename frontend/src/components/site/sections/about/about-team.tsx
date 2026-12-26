import { Accent, ButtonLink, Container, Section } from "@components/site/ui";
import { RADCREW_URL } from "@constants/site";

/**
 * Who runs Forgeng. The page links to the RadCrew website instead of
 * repeating the team's own story here.
 */
export function AboutTeam() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container>
        <div className="s-on-dark relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-paper sm:px-12 sm:py-16 lg:px-16">
          <span aria-hidden="true" className="s-shape-block absolute top-1/2 right-16 hidden h-40 w-40 -translate-y-1/2 lg:block" />
          <span aria-hidden="true" className="s-shape-sphere absolute right-56 bottom-10 hidden h-24 w-24 lg:block" />

          <div className="relative max-w-xl">
            <p className="s-eyebrow text-white/55">Who runs Forgeng</p>
            <h2 className="u-display mt-5 text-4xl leading-[1.04] sm:text-5xl">
              Run by the <Accent>RadCrew</Accent> engineering team.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              RadCrew is a remote team of working engineers. They choose every cohort, mentor
              every student, and review the work line by line.
            </p>
            <ButtonLink href={RADCREW_URL} variant="light" arrow className="mt-10">
              Visit radcrew.org
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
