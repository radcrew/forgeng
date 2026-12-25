import { Container, Section, SectionHeading } from "@components/site/ui";

interface PageIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
}

/** The opening block of an inner page: a label, the page title, and an intro. */
export function PageIntro({ eyebrow, title, intro }: PageIntroProps) {
  return (
    <Section className="pt-14 sm:pt-20 lg:pt-24">
      <Container>
        <SectionHeading level={1} eyebrow={eyebrow} title={title} intro={intro} />
      </Container>
    </Section>
  );
}
