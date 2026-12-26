import Link from "next/link";

import { CheckItem, PanelHeading, PanelSection, panelStyles } from "@components/site/ui";
import { findSkill, type Role, type PanelColor } from "@constants/site";

/**
 * The duties of the role beside the skills it needs, in a second colored
 * panel. Each skill opens its own page.
 */
export function RoleWork({ role, color }: { role: Role; color: PanelColor }) {
  const skills = role.skills.flatMap((slug) => findSkill(slug) ?? []);

  return (
    <PanelSection>
      <div className={`${panelStyles(color)} grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14`}>
        <div>
          <PanelHeading eyebrow="What you will do" title="The work, and its tools." />
          <ul className="mt-8 grid gap-3">
            {role.work.map((duty) => (
              <CheckItem key={duty}>{duty}</CheckItem>
            ))}
          </ul>
        </div>

        <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-8">
          <h3 className="s-eyebrow text-ink/70">Skills you learn</h3>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {skills.map(({ skill, group }) => (
              <li key={skill.slug}>
                <Link
                  href={`/learn/skills/${skill.slug}`}
                  className={`flex items-center gap-3 rounded-2xl p-2.5 pr-3 ring-1 ring-white/70 transition-transform hover:-translate-y-0.5 ${group.tile}`}
                >
                  <span className="u-display flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/70 text-xl text-ink">
                    {skill.symbol}
                  </span>
                  <span className="text-sm font-semibold text-ink">{skill.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="s-eyebrow mt-8 text-ink/70">Tools of the job</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {role.tools.map((tool) => (
              <li key={tool} className="rounded-full bg-sand px-3 py-1.5 text-sm font-semibold text-ink">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PanelSection>
  );
}
