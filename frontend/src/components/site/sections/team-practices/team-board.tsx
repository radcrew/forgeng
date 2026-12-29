import { BOARD_COLUMNS, SAMPLE_TICKET } from "@constants/site";

// How many quiet cards each column holds, so the board looks like a real week.
const FILLER = [2, 1, 0, 2];
const ACTIVE = 2;

/**
 * A task board under the hero. The page's ticket sits in review, lit,
 * among quiet cards, so the whole flow of work is clear at a glance.
 */
export function TeamBoard() {
  return (
    <div aria-hidden="true" className="mx-auto grid max-w-5xl grid-cols-2 gap-2 rounded-[2rem] bg-white/60 p-2 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.5)] ring-1 ring-white sm:grid-cols-4">
      {BOARD_COLUMNS.map((column, index) => (
        <div key={column} className="rounded-[1.5rem] bg-paper-sunk/80 p-3 text-left">
          <p className="flex items-center justify-between px-1 text-xs font-semibold text-graphite">
            {column}
            <span className="u-nums">{FILLER[index] + (index === ACTIVE ? 1 : 0)}</span>
          </p>
          <div className="mt-3 grid gap-2">
            {index === ACTIVE && (
              <div className="rounded-2xl bg-white p-3 shadow-[0_16px_30px_-18px_rgba(240,83,28,0.6)] ring-2 ring-forge">
                <p className="u-nums text-[0.7rem] font-semibold text-forge-deep">{SAMPLE_TICKET.key}</p>
                <p className="mt-1 text-sm font-semibold leading-snug text-ink">{SAMPLE_TICKET.title}</p>
              </div>
            )}
            {Array.from({ length: FILLER[index] }, (_, card) => (
              <div key={card} className="grid gap-2 rounded-2xl bg-white/80 p-3">
                <span className="h-2 w-12 rounded-full bg-ink/15" />
                <span className="h-2.5 w-full rounded-full bg-ink/10" />
                <span className="h-2.5 w-2/3 rounded-full bg-ink/10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
