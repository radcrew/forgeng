import { HUNT_STAGES } from "@constants/site";

// Each stage jumps to its section on the page. The offer is covered by the toolkit.
const TARGETS = ["#resume", "#cover-letter", "#interviews", "#toolkit"];

/** The job hunt as a tracker of four stages, each a jump link down the page. */
export function HuntStages() {
  return (
    <nav aria-label="Job hunt stages" className="mx-auto max-w-4xl">
      <ol className="grid grid-cols-2 gap-2 rounded-[2rem] bg-white/70 p-2 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.5)] ring-1 ring-white sm:grid-cols-4">
        {HUNT_STAGES.map((stage, index) => (
          <li key={stage}>
            <a
              href={TARGETS[index]}
              className={`flex items-center gap-3 rounded-[1.5rem] px-4 py-3.5 font-semibold transition-colors ${
                index === HUNT_STAGES.length - 1 ? "bg-ink text-paper hover:bg-ink/90" : "text-ink hover:bg-white"
              }`}
            >
              <span
                className={`u-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${
                  index === HUNT_STAGES.length - 1 ? "bg-forge text-ink" : "bg-sand text-ink"
                }`}
              >
                {index + 1}
              </span>
              {stage}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
