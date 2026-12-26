import Link from "next/link";

import { Accent, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { PROGRAM_LEVELS, SKILL_GROUPS, type Skill } from "@constants/site";

/** The number of the first tile in each group, so tiles count up across rows. */
const FIRST_NUMBERS = SKILL_GROUPS.map((_, index) =>
  SKILL_GROUPS.slice(0, index).reduce((count, group) => count + group.skills.length, 1),
);

/** The temper color of the level where a skill is first used. */
const levelOf = (skill: Skill) => PROGRAM_LEVELS[skill.level - 1];

/** One skill as an element tile: its number, symbol, name, and first level. It opens the skill's page. */
function SkillTile({ skill, number, tile }: { skill: Skill; number: number; tile: string }) {
  const level = levelOf(skill);
  return (
    <li>
      <Link
        href={`/learn/skills/${skill.slug}`}
        className={`flex h-full flex-col rounded-3xl p-5 ring-1 ring-white/70 transition-transform duration-300 hover:-translate-y-1 ${tile}`}
      >
      <div className="flex items-center justify-between">
        <span className="u-nums text-xs font-semibold text-ink/55">{String(number).padStart(2, "0")}</span>
        <span
          title={`First used in level ${skill.level}, ${level?.temper}`}
          className="h-3 w-3 rounded-full ring-2 ring-white/80"
          style={{ background: level?.colors[1] }}
        />
      </div>
      <p aria-hidden="true" className="u-display mt-4 text-5xl leading-none text-ink">
        {skill.symbol}
      </p>
      <h3 className="mt-4 font-semibold text-ink">{skill.name}</h3>
      <p className="mt-1 text-sm leading-snug text-graphite">{skill.text}</p>
      <p className="sr-only">
        First used in level {skill.level}, {level?.title}.
      </p>
      </Link>
    </li>
  );
}

/**
 * Every skill as a tile in a table of elements, one row per group. A small
 * dot in each tile shows, in the temper colors of the Program page, the
 * level where students first use that skill.
 */
export function LearnAlloy() {
  return (
    <Section id="skills" className="isolate scroll-mt-24 pt-6 sm:pt-8 lg:pt-10">
      <Drift shape="ring" size={9} delay={3} className="top-[40%] -left-10" />
      <Drift shape="disc" size={8} depth="far" delay={9} className="right-[3%] bottom-24" />

      <Container size="wide">
        <div className="rounded-[2.25rem] bg-white/70 p-5 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-8 lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="The alloy"
              title={
                <>
                  Sixteen skills. One <Accent>engineer.</Accent>
                </>
              }
              intro="Steel is an alloy, a mix of elements. An engineer is a mix of skills. Open any tile to see how you learn it."
            />
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-graphite lg:justify-end">
              {PROGRAM_LEVELS.map((level, index) => (
                <li key={level.temper} className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: level.colors[1] }} />
                  Level {index + 1}, {level.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 space-y-8 lg:space-y-5">
            {SKILL_GROUPS.map((group, groupIndex) => (
              <div key={group.name} className="grid gap-4 lg:grid-cols-[13rem_1fr] lg:items-center lg:gap-6">
                <div>
                  <h3 className="u-title text-xl text-ink">{group.name}</h3>
                  <p className="mt-1 text-sm text-graphite">{group.text}</p>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {group.skills.map((skill, index) => (
                    <SkillTile
                      key={skill.name}
                      skill={skill}
                      number={(FIRST_NUMBERS[groupIndex] ?? 1) + index}
                      tile={group.tile}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
