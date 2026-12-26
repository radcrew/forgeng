import { Accent, Badge, ButtonLink, Container, Drift, Glow } from "@components/site/ui";
import { APPLY_LINK, PROGRAM_LEVELS, type Skill, type SkillDetail, type SkillGroup } from "@constants/site";

interface SkillHeroProps {
  skill: Skill;
  group: SkillGroup;
  detail: SkillDetail;
}

/**
 * The opening of a skill page: one centered headline, as on the Learn page's
 * reference design. The skill's element tile stands large at the left edge,
 * like a sample on a workbench.
 */
export function SkillHero({ skill, group, detail }: SkillHeroProps) {
  const level = PROGRAM_LEVELS[skill.level - 1];
  const facts = ["Learned on real tasks", "Reviewed by working engineers"];

  return (
    <section className="relative isolate pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
      <Glow color="amber" className="-top-32 left-1/2 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2" />
      <Glow color="sky" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="ring" size={10} delay={3} className="top-24 right-[5%]" />
      <Drift shape="rivet" size={3} depth="far" delay={6} className="right-[14%] bottom-16" />

      {/* The skill's element tile, large and tilted, at the edge of the hero. */}
      <div
        aria-hidden="true"
        className={`absolute top-36 left-[2.5%] hidden w-52 -rotate-[9deg] flex-col rounded-[2rem] p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.45)] ring-1 ring-white/70 backdrop-blur-sm xl:flex ${group.tile}`}
      >
        <span className="flex items-center justify-between text-sm font-semibold text-ink/55">
          {group.name}
          <span className="h-3.5 w-3.5 rounded-full ring-2 ring-white/80" style={{ background: level?.colors[1] }} />
        </span>
        <span className="u-display mt-6 text-8xl leading-none text-ink">{skill.symbol}</span>
        <span className="mt-5 font-semibold text-ink">{skill.name}</span>
      </div>

      <Container>
        <div className="u-rise mx-auto max-w-4xl text-center">
          <Badge>
            {group.name} · {skill.name}
          </Badge>
          <h1 className="u-display mt-8 text-[2.75rem] leading-[1] text-balance text-ink sm:text-7xl lg:text-[5.25rem]">
            {detail.headline[0]} <Accent>{detail.headline[1]}</Accent>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">{detail.intro}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href="/learn#skills" size="lg" variant="outline" className="bg-white/70">
              All skills
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-2 text-sm font-semibold text-ink">
            <li className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 ring-1 ring-white">
              <span className="h-3 w-3 rounded-full" style={{ background: level?.colors[1] }} />
              First used in level {skill.level}, {level?.title}
            </li>
            {facts.map((fact) => (
              <li key={fact} className="rounded-full bg-white/70 px-4 py-2 ring-1 ring-white">
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
