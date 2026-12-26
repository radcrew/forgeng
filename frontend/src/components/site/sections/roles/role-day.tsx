import { CalendarDays } from "lucide-react";

import { Container, Section } from "@components/site/ui";
import type { Role } from "@constants/site";

// A soft tint per block, so the day reads like a real calendar.
const BLOCK_TINTS = ["bg-panel-amber/45 border-panel-amber", "bg-panel-sky/45 border-panel-sky", "bg-panel-rose/40 border-panel-rose"];

/**
 * A normal working day in the role, in one large colored panel: the idea on
 * the left, and on the right the day drawn as a calendar.
 */
export function RoleDay({ role, panel }: { role: Role; panel: string }) {
  return (
    <Section className="pt-0 pb-4 sm:pt-0 sm:pb-5 lg:pt-0 lg:pb-5">
      <Container size="wide">
        <div className={`grid gap-10 rounded-[2.5rem] p-6 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14 lg:p-14 ${panel}`}>
          <div>
            <p className="s-eyebrow text-ink">A day in the role</p>
            <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">This is the job.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
              A normal Tuesday in this role, on a remote team. At Forgeng your days look like this from the
              first level, on a real product.
            </p>
          </div>

          <figure className="rounded-[2rem] bg-white/55 p-3 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.55)] ring-1 ring-white/70 sm:p-4">
            <figcaption className="flex items-center justify-between rounded-2xl bg-white/85 px-5 py-4 font-semibold text-ink">
              <span className="flex items-center gap-3">
                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                Tuesday
              </span>
              <span className="text-sm text-graphite">Your calendar</span>
            </figcaption>
            <ol className="mt-2 grid gap-2">
              {role.day.map((moment, index) => (
                <li
                  key={moment.time}
                  className={`grid grid-cols-[3.5rem_1fr] items-start gap-4 rounded-2xl border-l-4 p-5 ${BLOCK_TINTS[index]}`}
                >
                  <span className="u-nums pt-0.5 text-sm font-semibold text-ink/70">{moment.time}</span>
                  <p className="font-medium leading-relaxed text-ink">{moment.text}</p>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
