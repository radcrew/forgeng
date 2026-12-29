import { HUNT_STAGES } from "@constants/site";
import { cn } from "@utils";

/** The job hunt as a tracker of four stages, each a jump link down the page. The last stage is lit. */
export function HuntStages() {
  return (
    <nav aria-label="Job hunt stages" className="mx-auto max-w-4xl">
      <ol className="grid grid-cols-2 gap-2 rounded-[2rem] bg-white/70 p-2 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.5)] ring-1 ring-white sm:grid-cols-4">
        {HUNT_STAGES.map((stage, index) => {
          const last = index === HUNT_STAGES.length - 1;
          return (
            <li key={stage.name}>
              <a
                href={stage.target}
                className={cn(
                  "flex items-center gap-3 rounded-[1.5rem] px-4 py-3.5 font-semibold transition-colors",
                  last ? "bg-ink text-paper hover:bg-ink/90" : "text-ink hover:bg-white",
                )}
              >
                <span
                  className={cn(
                    "u-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs",
                    last ? "bg-forge text-ink" : "bg-sand text-ink",
                  )}
                >
                  {index + 1}
                </span>
                {stage.name}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
