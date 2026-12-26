import Link from "next/link";

import { Accent, ButtonLink, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { findSkill, PROGRAM_LEVELS, type Skill, type SkillDetail } from "@constants/site";
import { cn } from "@utils";

/**
 * Where the skill is used: the four levels in their temper colors, lit from
 * the level where the skill starts, and the skills that go well with it.
 */
export function SkillPath({ skill, detail }: { skill: Skill; detail: SkillDetail }) {
  const related = detail.related.flatMap((slug) => findSkill(slug) ?? []);

  return (
    <Section className="isolate">
      <Drift shape="bar" size={12} depth="far" delay={2} className="top-20 right-[6%]" />

      <Container>
        <SectionHeading
          eyebrow="Where you use it"
          title={
            <>
              From level {skill.level} to your <Accent>first job.</Accent>
            </>
          }
          intro="Once you start using a skill, you keep using it in every level after, until it feels natural."
        />

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAM_LEVELS.map((level, index) => {
            const used = index + 1 >= skill.level;
            return (
              <li
                key={level.temper}
                className={cn(
                  "rounded-3xl p-5 transition-opacity",
                  // Pale straw needs dark text. The darker tempers take white.
                  index === 0 ? "text-ink" : "text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.3)]",
                  used ? "opacity-100" : "opacity-30 grayscale",
                )}
                style={{ background: `linear-gradient(150deg, ${level.colors[0]}, ${level.colors[1]} 45%, ${level.colors[2]})` }}
              >
                <p className="s-eyebrow">
                  Level {index + 1} · {level.temper}
                </p>
                <p className="u-title mt-8 text-xl">{level.title}</p>
                <p className="sr-only">{used ? "You use this skill here." : "Before this skill starts."}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="u-title text-2xl text-ink">Goes well with</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {related.map(({ skill: other, group }) => (
                <li key={other.slug}>
                  <Link
                    href={`/learn/skills/${other.slug}`}
                    className={`flex items-center gap-4 rounded-2xl py-3 pr-5 pl-3 ring-1 ring-white/70 transition-transform hover:-translate-y-0.5 ${group.tile}`}
                  >
                    <span className="u-display flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 text-2xl text-ink">
                      {other.symbol}
                    </span>
                    <span className="font-semibold text-ink">{other.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/program" variant="outline" arrow className="self-start bg-white/70 lg:self-auto">
            See how the levels work
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
