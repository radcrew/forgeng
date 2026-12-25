import {
  Accent,
  ButtonLink,
  Container,
  PhotoFrame,
  SampleNote,
  Section,
  SectionHeading,
} from "@components/site/ui";
import { RADCREW_URL, TEAM } from "@constants/site";

/** Who runs the forge: the RadCrew engineers, who are also the mentors. */
export function Team() {
  return (
    <Section tone="white" id="team">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who runs Forgeng"
              title={
                <>
                  Built and run by the <Accent>RadCrew</Accent> team.
                </>
              }
              intro="RadCrew is a remote engineering team that ships real products for real clients. The same engineers mentor every cohort and review your work line by line."
            />
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={RADCREW_URL} variant="outline" arrow>
                Visit radcrew.org
              </ButtonLink>
              <SampleNote>Sample team members</SampleNote>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {TEAM.map((member, index) => (
              <li key={member.name} className={index === 2 ? "col-span-2 sm:col-span-1" : undefined}>
                <PhotoFrame
                  photo={member.photo}
                  aspect={index === 2 ? "aspect-[16/10] sm:aspect-[3/4]" : "aspect-[3/4]"}
                  focus="top"
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                  caption={
                    <>
                      <p className="u-title text-lg">{member.name}</p>
                      <p className="text-sm text-white/75">{member.role}</p>
                    </>
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
