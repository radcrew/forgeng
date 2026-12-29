import { Accent, Badge, Container, Drift, Glow } from "@components/site/ui";
import { findRole, ROLES } from "@constants/site";

import { JobCard } from "./job-card";

// Three posts fanned out, one from each family, like offers on a desk.
const FAN = [
  { slug: "ui-ux-designer", className: "top-0 right-0 rotate-[6deg]" },
  { slug: "ai-engineer", className: "top-28 right-24 -rotate-[6deg] xl:right-44" },
  { slug: "frontend-engineer", className: "top-56 right-6 rotate-[2deg]" },
];

/** The opening of the Roles page, with three job posts fanned out beside it. */
export function RolesHero() {
  return (
    <section className="relative isolate pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-16">
      <Glow color="amber" className="-top-32 left-1/4 h-[34rem] w-[min(56rem,100%)]" />
      <Glow color="rose" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="ring" size={9} depth="far" delay={2} className="top-[26rem] left-[44%]" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="u-rise">
            <Badge>Learn · Roles</Badge>
            <h1 className="u-display mt-8 text-[2.9rem] leading-[0.98] text-balance text-ink sm:text-7xl lg:text-[5.25rem]">
              Pick the job you want. <Accent>Train for it.</Accent>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-graphite sm:text-xl">
              {ROLES.length} roles across engineering, data, and design. Each one shows a real working day, the
              skills it needs, and what you build in every level.
            </p>
          </div>

          <div aria-hidden="true" className="relative hidden h-[30rem] lg:block">
            {FAN.map(({ slug, className }) => {
              const role = findRole(slug);
              return role && <JobCard key={slug} role={role} className={`absolute h-auto w-72 ${className}`} />;
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
