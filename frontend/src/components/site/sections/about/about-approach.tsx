import { CodeXml, HandCoins, HeartHandshake } from "lucide-react";

import { Accent, Container, Section, SectionHeading } from "@components/site/ui";
import { ABOUT_PRINCIPLES } from "@constants/site";

// One icon and color per idea, written out in full so Tailwind can see them.
const LOOKS = [
  { icon: HandCoins, color: "text-forge-deep" },
  { icon: CodeXml, color: "text-quench-deep" },
  { icon: HeartHandshake, color: "text-ink" },
];

/** How the program works, in three short ideas. */
export function AboutApproach() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our approach"
          title={
            <>
              Give people a real chance, and <Accent>engineers</Accent> follow.
            </>
          }
          intro="We do not teach from slides. Students join a cohort, work remotely on real tasks, and get honest reviews until their work meets a professional standard."
        />

        <ul className="mt-16 grid gap-10 text-center sm:grid-cols-3">
          {ABOUT_PRINCIPLES.map((principle, index) => {
            const { icon: Icon, color } = LOOKS[index];
            return (
              <li key={principle.title}>
                <Icon aria-hidden="true" className={`mx-auto h-11 w-11 ${color}`} strokeWidth={1.25} />
                <h3 className="u-title mt-5 text-xl text-ink">{principle.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-graphite">{principle.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
