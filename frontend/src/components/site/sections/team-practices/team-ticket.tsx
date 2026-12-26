import { Bug } from "lucide-react";

import { CheckItem, PanelHeading, PanelSection, panelStyles } from "@components/site/ui";
import { SAMPLE_TICKET, TICKET_RULES } from "@constants/site";

/** The ticket, in a colored panel: the rules on the left, and one well-written ticket on the right. */
export function TeamTicket() {
  const ticket = SAMPLE_TICKET;

  return (
    <PanelSection joined>
      <div className={`${panelStyles("amber")} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14`}>
        <div>
          <PanelHeading eyebrow="1 · The ticket" title="Work starts with a clear ticket." />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
            Teams plan and track every piece of work in a tool like Jira or Linear. You learn to read tickets, ask
            about them, and write your own.
          </p>
          <ul className="mt-8 grid gap-3">
            {TICKET_RULES.map((rule) => (
              <CheckItem key={rule}>{rule}</CheckItem>
            ))}
          </ul>
        </div>

        <article className="rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-8">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span className="flex items-center gap-1.5 rounded-full bg-forge/15 px-2.5 py-1 text-forge-deep">
              <Bug aria-hidden="true" className="h-3.5 w-3.5" />
              {ticket.type}
            </span>
            <span className="u-nums text-graphite">{ticket.key}</span>
            <span className="ml-auto rounded-full bg-sand px-2.5 py-1 text-ink">{ticket.points} points</span>
          </p>
          <h3 className="u-title mt-5 text-2xl leading-snug text-ink sm:text-3xl">{ticket.title}</h3>
          <p className="s-eyebrow mt-7 text-ink/70">Why</p>
          <p className="mt-2 leading-relaxed text-ink">{ticket.why}</p>
          <p className="s-eyebrow mt-7 text-ink/70">Done when</p>
          <ul className="mt-3 grid gap-2">
            {ticket.criteria.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl bg-paper-sunk px-4 py-3 text-ink">
                <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 rounded border-2 border-ink/30" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </PanelSection>
  );
}
