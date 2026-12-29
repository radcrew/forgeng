import { Accent, ButtonLink, Container, Section } from "@components/site/ui";
import { RADCREW_URL } from "@constants/site";

/**
 * Who runs Forgeng. The page links to the RadCrew website instead of
 * repeating the team's own story here.
 */
export function AboutTeam() {
  return (
    <Section>
      <Container size="wide">
        <div className="s-on-dark relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-paper sm:px-12 sm:py-16 lg:px-16">
          <div className="relative max-w-xl">
            <h2 className="u-display s-h2">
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
