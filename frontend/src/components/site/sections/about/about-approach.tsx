import { CodeXml, HandCoins, HeartHandshake } from "lucide-react";

import { Accent, Container, Drift, Glow, Section, SectionHeading } from "@components/site/ui";
import { ABOUT_PRINCIPLES } from "@constants/site";

// One icon and panel color per idea, written out in full so Tailwind can see them.
const LOOKS = [
  { icon: HandCoins, panel: "bg-panel-amber" },
  { icon: CodeXml, panel: "bg-panel-teal" },
  { icon: HeartHandshake, panel: "bg-panel-rose" },
];

/** How the program works, in three colored panels like the steps on the home page. */
export function AboutApproach() {
  return (
    <Section className="isolate pt-0 sm:pt-0 lg:pt-0">
      <Glow color="sky" className="top-1/3 -left-48 h-[32rem] w-[32rem]" />
      <Drift shape="rivet" size={3} delay={2} className="top-16 right-[11%]" />
      <Drift shape="ring" size={7} depth="far" delay={7} className="top-28 left-[8%]" />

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

        <ul className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-3">
          {ABOUT_PRINCIPLES.map((principle, index) => {
            const { icon: Icon, panel } = LOOKS[index];
            return (
              <li key={principle.title} className={`flex flex-col rounded-[2rem] p-7 sm:p-9 ${panel}`}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/60">
                  <Icon aria-hidden="true" className="h-7 w-7 text-ink" strokeWidth={1.75} />
                </span>
                <span className="s-eyebrow mt-10 text-ink/60">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="u-display mt-3 text-3xl text-ink">{principle.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/80">{principle.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
