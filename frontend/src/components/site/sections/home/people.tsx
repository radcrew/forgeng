import {
  Accent,
  ButtonLink,
  Container,
  LogoStrip,
  PhotoFrame,
  SampleNote,
  Section,
  SectionHeading,
} from "@components/site/ui";
import { MENTORS, SUPPORTERS } from "@constants/site";

/** The people who make the forge run: mentors who review, and backers who fund. */
export function People() {
  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The people behind it"
              title={
                <>
                  Working engineers. <Accent>Real reviews.</Accent>
                </>
              }
              intro="Our mentors write software for a living. They review your work line by line, the way a team would at your first job."
            />
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/support" variant="outline" arrow>
                Become a mentor
              </ButtonLink>
              <SampleNote>Sample mentors</SampleNote>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {MENTORS.map((mentor, index) => (
              <li key={mentor.name} className={index === 2 ? "col-span-2 sm:col-span-1" : undefined}>
                <PhotoFrame
                  photo={mentor.photo}
                  aspect={index === 2 ? "aspect-[16/10] sm:aspect-[3/4]" : "aspect-[3/4]"}
                  focus="top"
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                  caption={
                    <>
                      <p className="u-title text-lg">{mentor.name}</p>
                      <p className="text-sm text-white/75">{mentor.role}</p>
                    </>
                  }
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 border-t border-line pt-12">
          <LogoStrip label="Backed by supporters and investors" items={SUPPORTERS} />
          <div className="mt-6 text-center">
            <SampleNote>Sample names</SampleNote>
          </div>
        </div>
      </Container>
    </Section>
  );
}
