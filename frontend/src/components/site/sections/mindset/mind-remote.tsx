import { Container, Section } from "@components/site/ui";
import { OVERLAP, REMOTE_HABITS } from "@constants/site";

// The timeline runs from 06:00 to midnight, in the student's local time.
const START = 6;
const END = 24;
const TICKS = [6, 9, 12, 15, 18, 21, 24];

const toPercent = (hour: number) => `${((hour - START) / (END - START)) * 100}%`;
const clock = (hour: number) => `${String(hour % 24).padStart(2, "0")}:00`;

/** One working day drawn as a bar on the shared timeline. */
function DayBar({ label, from, to, className }: { label: string; from: number; to: number; className: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-ink">
        {label}
        <span className="u-nums ml-2 font-normal text-ink/60">
          {clock(from)} to {clock(to)}
        </span>
      </p>
      <div className="relative mt-2 h-9 rounded-full bg-white/50">
        <span className={`absolute inset-y-0 rounded-full ${className}`} style={{ left: toPercent(from), right: `calc(100% - ${toPercent(to)})` }} />
      </div>
    </div>
  );
}

/**
 * Working with US and Canadian teams, in a colored panel: two working days
 * on one timeline with the shared hours lit, and the habits that make
 * remote work go well.
 */
export function MindRemote() {
  const { you, team } = OVERLAP;
  const shared = { from: Math.max(you.from, team.from), to: Math.min(you.to, team.to) };

  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="rounded-[2.5rem] bg-panel-teal p-6 sm:p-10 lg:p-14">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-14">
            <div>
              <p className="s-eyebrow text-ink">4 · US and Canadian teams</p>
              <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Far away, fully in step.</h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              Remote teams across the ocean share only a few hours each day. The engineers they keep make those hours
              count, and write so clearly that the rest of the day runs by itself.
            </p>
          </div>

          <figure className="mt-10 rounded-[2rem] bg-white/45 p-5 ring-1 ring-white/70 sm:p-8">
            <div className="grid gap-5">
              <DayBar label={you.label} from={you.from} to={you.to} className="bg-ink" />
              <DayBar label={team.label} from={team.from} to={team.to} className="bg-forge" />
            </div>
            <div className="relative mt-3 h-2">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 rounded-full bg-white"
                style={{ left: toPercent(shared.from), right: `calc(100% - ${toPercent(shared.to)})` }}
              />
            </div>
            <ol aria-hidden="true" className="u-nums mt-3 flex justify-between text-[0.7rem] text-ink/55">
              {TICKS.map((tick) => (
                <li key={tick}>{clock(tick)}</li>
              ))}
            </ol>
            <figcaption className="mt-5 text-sm text-ink/70">
              An example day, in your local time. The white line marks the shared hours,{" "}
              <span className="u-nums font-semibold text-ink">
                {clock(shared.from)} to {clock(shared.to)}
              </span>
              , kept for live talks.
            </figcaption>
          </figure>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REMOTE_HABITS.map((habit) => (
              <li key={habit.title} className="rounded-[1.75rem] bg-white/85 p-6 ring-1 ring-white">
                <h3 className="u-title text-xl text-ink">{habit.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{habit.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
