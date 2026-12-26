import { MessageSquareText } from "lucide-react";

import { Container, Section } from "@components/site/ui";
import { CLIENT_POST, PROPOSAL } from "@constants/site";

/**
 * The proposal, in a colored panel: a client's short job post, then a
 * proposal written for it, with a note in the margin on why each line works.
 */
export function FreeProposal() {
  return (
    <Section className="pt-0 pb-4 sm:pt-0 sm:pb-5 lg:pt-0 lg:pb-5">
      <Container size="wide">
        <div className="grid gap-10 rounded-[2.5rem] bg-panel-rose p-6 sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14 lg:p-14">
          <div>
            <p className="s-eyebrow text-ink">The proposal</p>
            <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Four lines that win the job.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
              Clients read dozens of proposals. The ones that win are short, about the client&apos;s problem, and end
              with an easy next step. You write them on real posts, and a mentor marks them up.
            </p>
            <figure className="mt-8 rounded-[1.5rem] bg-white/60 p-5 ring-1 ring-white/70">
              <figcaption className="s-eyebrow text-ink/55">The client&apos;s post</figcaption>
              <blockquote className="mt-3 font-medium leading-relaxed text-ink">{CLIENT_POST}</blockquote>
            </figure>
          </div>

          <figure className="rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-8">
            <figcaption className="flex items-center gap-3 font-semibold text-ink">
              <MessageSquareText aria-hidden="true" className="h-4 w-4" />
              Your proposal
            </figcaption>
            <ol className="mt-6 grid gap-5">
              {PROPOSAL.map((line, index) => (
                <li key={line.text} className="grid gap-2 md:grid-cols-[1fr_12rem] md:gap-6">
                  <p className="text-lg leading-relaxed text-ink">{line.text}</p>
                  <p className="flex items-start gap-2 self-start rounded-xl border-l-4 border-forge bg-forge/10 px-3 py-2 text-sm font-medium text-forge-deep">
                    <span className="u-nums font-bold">{index + 1}</span>
                    {line.note}
                  </p>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
