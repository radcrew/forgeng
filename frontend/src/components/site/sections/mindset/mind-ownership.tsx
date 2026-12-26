import { Check, Hourglass } from "lucide-react";

import { PanelHeading, PanelSection, panelStyles } from "@components/site/ui";
import { OWNERSHIP_ROWS } from "@constants/site";

/**
 * Ownership, in a colored panel: the same four moments handled two ways,
 * by someone who waits and by someone who owns the result.
 */
export function MindOwnership() {
  return (
    <PanelSection joined>
      <div className={panelStyles("sky")}>
        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr] xl:items-end xl:gap-14">
          <div>
            <PanelHeading eyebrow="1 · Ownership" title="Own the result, not the ticket." />
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink/80">
            Companies do not hire people to close tickets. They hire people who make sure the problem is solved.
            The difference shows in small moments, every day.
          </p>
        </div>

        <div className="mt-10 grid gap-2">
          <div aria-hidden="true" className="hidden grid-cols-2 gap-2 px-2 text-sm font-semibold text-ink/60 md:grid">
            <span>Someone who waits</span>
            <span>Someone who owns it</span>
          </div>
          {OWNERSHIP_ROWS.map((row) => (
            <div key={row.owns} className="grid gap-2 md:grid-cols-2">
              <p className="flex items-start gap-3 rounded-2xl bg-white/45 p-5 text-ink/70">
                <Hourglass aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <span className="sr-only">Someone who waits: </span>
                  {row.waits}
                </span>
              </p>
              <p className="flex items-start gap-3 rounded-2xl bg-white p-5 font-semibold text-ink shadow-[0_20px_40px_-30px_rgba(11,12,14,0.5)]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                </span>
                <span>
                  <span className="sr-only">Someone who owns it: </span>
                  {row.owns}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </PanelSection>
  );
}
