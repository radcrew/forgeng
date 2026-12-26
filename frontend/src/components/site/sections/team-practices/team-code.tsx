import { Check, GitPullRequest } from "lucide-react";

import { Container, Section } from "@components/site/ui";
import { COMMIT_LOG, SAMPLE_PR } from "@constants/site";

/**
 * Commits and the pull request, in a second colored panel: the branch's
 * history in a terminal, beside the pull request that ships it.
 */
export function TeamCode() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="rounded-[2.5rem] bg-panel-teal p-6 sm:p-10 lg:p-14">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-14">
            <div>
              <p className="s-eyebrow text-ink">2 · Commits and pull requests</p>
              <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Small steps, clearly named.</h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              Each commit does one thing, with a message the team can read in a year. The pull request tells reviewers
              what changed, why, and how to test it.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-[1.75rem] bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(11,12,14,0.6)]">
              <figcaption className="border-b border-white/10 px-6 py-4 font-mono text-xs text-white/55">
                git log --oneline
              </figcaption>
              <ol className="grid gap-3 overflow-x-auto px-6 py-5 font-mono text-[0.8rem] leading-6">
                {COMMIT_LOG.map((commit) => (
                  <li key={commit.hash} className="flex gap-3 whitespace-nowrap">
                    <span className="text-panel-amber">{commit.hash}</span>
                    <span className="text-white/85">{commit.message}</span>
                  </li>
                ))}
              </ol>
            </figure>

            <article className="rounded-[1.75rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-7">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#2f9e6b]">
                <GitPullRequest aria-hidden="true" className="h-4 w-4" />
                Approved, ready to merge
              </p>
              <h3 className="u-title mt-3 text-xl leading-snug text-ink">{SAMPLE_PR.title}</h3>
              <dl className="mt-5 grid gap-3">
                {SAMPLE_PR.sections.map((section) => (
                  <div key={section.label}>
                    <dt className="text-sm font-semibold text-ink">{section.label}</dt>
                    <dd className="text-sm leading-relaxed text-graphite">{section.text}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {SAMPLE_PR.checks.map((check) => (
                  <li key={check} className="flex items-center gap-1.5 rounded-full bg-[#2f9e6b]/10 px-3 py-1 text-xs font-semibold text-[#1f7a50]">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
                    {check}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </Container>
    </Section>
  );
}
