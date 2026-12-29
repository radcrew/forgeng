import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Accent, AutoTabs, ButtonLink, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { ROLES, type Role } from "@constants/site";

/** A normal working day in one role: three moments on a line, and the tools of the job. */
function RoleDay({ role }: { role: Role }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
      <ol className="rounded-[2rem] bg-white/85 p-6 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-8">
        {role.day.map((moment, index) => (
          <li key={moment.time} className="relative flex gap-5 pb-7 last:pb-0">
            {index < role.day.length - 1 && (
              <span aria-hidden="true" className="absolute top-9 bottom-0 left-[1.6rem] w-px bg-line" />
            )}
            <span className="u-nums flex h-8 w-[3.25rem] shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-paper">
              {moment.time}
            </span>
            <p className="pt-1 text-lg leading-relaxed text-ink">{moment.text}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-col rounded-[2rem] bg-panel-amber p-6 sm:p-8">
        <p className="s-eyebrow text-ink/60">{role.name}</p>
        <p className="u-title mt-4 text-2xl leading-snug text-ink">{role.short}</p>
        <p className="mt-8 text-sm font-semibold text-ink/60">Tools of the job</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {role.tools.map((tool) => (
            <li key={tool} className="rounded-full bg-white/70 px-3 py-1.5 text-sm font-semibold text-ink">
              {tool}
            </li>
          ))}
        </ul>
        <Link
          href={`/learn/roles/${role.slug}`}
          className="group mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-ink"
        >
          See the full role
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

/**
 * A working day in each featured role, as tabs that play by themselves, so
 * a visitor sees several roles without clicking.
 */
export function LearnRoles() {
  const tabs = ROLES.filter((role) => role.featured).map((role) => ({
    id: `role-${role.slug}`,
    label: role.name,
    content: <RoleDay role={role} />,
  }));

  return (
    <Section id="roles" className="isolate scroll-mt-24">
      <Drift shape="ring" size={9} depth="far" delay={4} className="top-16 right-[6%]" />

      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Roles"
            title={
              <>
                A working day, in every <Accent>role.</Accent>
              </>
            }
            intro="Pick the job you want. This is what a normal day looks like once you have it."
          />
          <ButtonLink href="/learn/roles" variant="outline" arrow className="self-start bg-white/70 lg:self-auto">
            All {ROLES.length} roles
          </ButtonLink>
        </div>
        <AutoTabs label="Roles" tabs={tabs} className="mt-10" />
      </Container>
    </Section>
  );
}
