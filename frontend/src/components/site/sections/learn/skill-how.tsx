import { ArrowDown, ArrowRight, Check, Hammer } from "lucide-react";

import { Container, Section } from "@components/site/ui";
import { PROGRAM_LEVELS, type Skill, type SkillDetail } from "@constants/site";

// A soft tint per step, so the three steps read as one flow.
const STEP_TINTS = ["bg-panel-amber/45", "bg-panel-rose/40", "bg-panel-sky/45"];

interface SkillHowProps {
  skill: Skill;
  detail: SkillDetail;
  panel: string;
}

/**
 * How a skill is learned, in one large colored panel: the idea on the left,
 * and on the right a drawn flow from a real task, through three steps, to
 * what the student can do at the end.
 */
export function SkillHow({ skill, detail, panel }: SkillHowProps) {
  const level = PROGRAM_LEVELS[skill.level - 1];

  return (
    <Section className="pt-0 pb-4 sm:pt-0 sm:pb-5 lg:pt-0 lg:pb-5">
      <Container size="wide">
        <div className={`grid gap-10 rounded-[2.5rem] p-6 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14 lg:p-14 ${panel}`}>
          <div>
            <p className="s-eyebrow text-ink">How you learn it</p>
            <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Three steps, on real work.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">{detail.how}</p>
          </div>

          <figure className="rounded-[2rem] bg-white/55 p-3 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.55)] ring-1 ring-white/70 sm:p-4">
            <p className="flex items-center gap-3 rounded-2xl bg-white/85 px-5 py-4 font-semibold text-ink">
              <Hammer aria-hidden="true" className="h-4 w-4" />
              On a real task, from level {skill.level}, {level?.title}
            </p>
            <ArrowDown aria-hidden="true" className="mx-auto my-2 h-4 w-4 text-ink/40" />
            <ol className="grid gap-2 sm:grid-cols-3">
              {detail.steps.map((step, index) => (
                <li key={step.title} className={`relative rounded-2xl p-5 ${STEP_TINTS[index]}`}>
                  <span className="u-nums text-xs font-semibold text-ink/55">0{index + 1}</span>
                  <h3 className="u-title mt-3 text-lg leading-snug text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{step.text}</p>
                  {index < detail.steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-1/2 -right-3 z-10 hidden h-4 w-4 -translate-y-1/2 rounded-full bg-white text-ink/60 sm:block"
                    />
                  )}
                </li>
              ))}
            </ol>
            <ArrowDown aria-hidden="true" className="mx-auto my-2 h-4 w-4 text-ink/40" />
            <figcaption className="flex items-center gap-3 rounded-2xl bg-ink px-5 py-4 font-semibold text-paper">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forge text-ink">
                <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {detail.result}
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
