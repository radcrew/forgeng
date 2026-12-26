import { Ban, BriefcaseBusiness, Wallet } from "lucide-react";

import { Accent, Container, Section, SectionHeading } from "@components/site/ui";
import { PROBLEMS } from "@constants/site";

const ICONS = [Wallet, BriefcaseBusiness, Ban];

/** The wall that talented graduates hit, and the one sentence that breaks it. */
export function Problem() {
  return (
    <Section>
      <Container>
        <div className="s-on-dark rounded-[2rem] bg-ink px-6 py-14 text-paper sm:px-12 sm:py-20 lg:px-16">
          <SectionHeading
            tone="ink"
            eyebrow="The problem"
            title={
              <>
                Talent is everywhere. <Accent>Chances are not.</Accent>
              </>
            }
            intro="Many graduates have the drive to become great engineers. What they lack is funding, experience, or a way in."
          />

          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {PROBLEMS.map((problem, index) => {
              const Icon = ICONS[index];
              return (
                <li key={problem.title} className="rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/10 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-forge">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="u-title mt-6 text-2xl text-paper">{problem.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{problem.text}</p>
                </li>
              );
            })}
          </ol>

          <p className="u-display mt-16 max-w-4xl text-3xl leading-tight text-paper sm:text-4xl lg:text-5xl">
            Forgeng removes all three. We <span className="text-forge">fund your training</span>, give
            you real work, and help you build a track record that employers trust.
          </p>
        </div>
      </Container>
    </Section>
  );
}
