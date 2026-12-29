import { Container, Drift, Section, SectionHeading } from "@components/site/ui";

interface PageIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
}

/**
 * The opening block of an inner page: a label, the page title, and an intro.
 * A few simple steel shapes drift in the empty space to the right.
 */
export function PageIntro({ eyebrow, title, intro }: PageIntroProps) {
  return (
    <Section className="isolate pt-12 sm:pt-16 lg:pt-20">
      <Drift shape="ring" size={10} className="top-16 right-[8%]" />
      <Drift shape="bar" size={12} depth="far" delay={4} className="right-[24%] bottom-8" />
      <Drift shape="rivet" size={3} delay={8} className="top-36 right-[30%]" />
      <Container>
        <SectionHeading level={1} eyebrow={eyebrow} title={title} intro={intro} />
      </Container>
    </Section>
  );
}
