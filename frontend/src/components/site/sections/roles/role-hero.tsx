import { Accent, Badge, ButtonLink, Container, Drift, Glow } from "@components/site/ui";
import { APPLY_LINK, type Role, type RoleFamily } from "@constants/site";

import { JobCard } from "./job-card";

/**
 * The opening of a role page: one centered headline. The role's job post
 * leans at the left edge, as the job the student trains for.
 */
export function RoleHero({ role, family }: { role: Role; family: RoleFamily }) {
  const facts = [family.name, "Remote-ready", "Built on real tasks"];

  return (
    <section className="relative isolate pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
      <Glow color="amber" className="-top-32 left-1/2 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2" />
      <Glow color="teal" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="bar" size={11} delay={2} className="top-28 right-[5%]" />
      <Drift shape="rivet" size={3} depth="far" delay={6} className="right-[14%] bottom-16" />

      <div aria-hidden="true" className="absolute top-36 left-[2.5%] hidden w-64 -rotate-[8deg] min-[90rem]:block">
        <JobCard role={role} className="shadow-[0_40px_80px_-40px_rgba(11,12,14,0.45)]" />
      </div>

      <Container>
        <div className="u-rise mx-auto max-w-4xl text-center">
          <Badge>Roles · {role.name}</Badge>
          <h1 className="u-display mt-8 text-[2.75rem] leading-[1] text-balance text-ink sm:text-7xl lg:text-[5.25rem]">
            {role.headline[0]} <Accent>{role.headline[1]}</Accent>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">{role.intro}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href="/learn/roles" size="lg" variant="outline" className="bg-white/70">
              All roles
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-2 text-sm font-semibold text-ink">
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
