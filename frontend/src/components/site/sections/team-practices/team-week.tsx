import { Container, Section } from "@components/site/ui";
import { TEAM_HABITS, TEAM_WEEK } from "@constants/site";
import { cn } from "@utils";

const TONES = {
  amber: "bg-panel-amber/50 border-panel-amber",
  sky: "bg-panel-sky/45 border-panel-sky",
  rose: "bg-panel-rose/40 border-panel-rose",
  teal: "bg-panel-teal/40 border-panel-teal",
};

/**
 * The team's week, in a colored panel: what each meeting is for, beside a
 * week calendar that shows how much time stays free for focused work.
 */
export function TeamWeek() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="grid gap-10 rounded-[2.5rem] bg-panel-sky p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14 lg:p-14">
          <div>
            <p className="s-eyebrow text-ink">4 · The team rhythm</p>
            <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Few meetings. Each one useful.</h2>
            <dl className="mt-8 grid gap-4">
              {TEAM_HABITS.map((habit) => (
                <div key={habit.title}>
                  <dt className="font-semibold text-ink">{habit.title}</dt>
                  <dd className="mt-0.5 leading-relaxed text-ink/75">{habit.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="rounded-[2rem] bg-white/60 p-3 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.55)] ring-1 ring-white/70 sm:p-4">
            <ol className="grid gap-2 sm:grid-cols-5">
              {TEAM_WEEK.map((day) => (
                <li key={day.day} className="flex gap-2 rounded-2xl bg-white/85 p-3 sm:min-h-[18rem] sm:flex-col">
                  <p className="w-10 shrink-0 pt-2 text-sm font-semibold text-ink sm:w-auto sm:pt-0 sm:text-center">{day.day}</p>
                  <ul className="grid flex-1 grid-cols-2 gap-1.5 sm:flex sm:flex-col">
                    {day.events.map((event) => (
                      <li key={event.title} className={cn("rounded-lg border-l-4 px-2.5 py-2", TONES[event.tone])}>
                        <span className="u-nums block text-[0.7rem] text-ink/60">{event.time}</span>
                        <span className="block text-xs font-semibold text-ink">{event.title}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <figcaption className="mt-3 rounded-2xl bg-ink px-5 py-4 text-sm font-semibold text-paper">
              The rest of the week is focused work on your tickets.
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
