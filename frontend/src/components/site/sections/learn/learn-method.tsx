import { BookOpen, GitPullRequest, Hammer } from "lucide-react";

import { Accent, ButtonLink, Container, Section, SectionHeading } from "@components/site/ui";

const STEPS = [
  { icon: BookOpen, title: "Read a short guide", text: "Just enough to start, written by working engineers." },
  { icon: Hammer, title: "Use it on a real task", text: "In a real product, with your cohort beside you." },
  { icon: GitPullRequest, title: "Get it reviewed", text: "A mentor checks your work and explains every comment." },
];

/** How a skill is learned: three steps, the same for every skill, and a link to the Program page. */
export function LearnMethod() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="How you learn"
              title={
                <>
                  No slides. You learn by <Accent>doing.</Accent>
                </>
              }
              intro="Every skill on this page is learned the same way, on real work."
            />
            <ButtonLink href="/program" variant="outline" arrow className="mt-8 bg-white/70">
              See how the levels work
            </ButtonLink>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="rounded-[2rem] bg-white/80 p-6 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-paper">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="u-display u-nums text-3xl text-ink/15">{index + 1}</span>
                </div>
                <h3 className="u-title mt-6 text-lg text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
