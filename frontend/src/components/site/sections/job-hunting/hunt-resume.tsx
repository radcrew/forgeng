import { Check, X } from "lucide-react";

import { AutoTabs, CheckItem, PanelHeading, PanelSection, panelStyles } from "@components/site/ui";
import { RESUME_RULES, RESUME_VERSIONS } from "@constants/site";
import { cn } from "@utils";

type Version = (typeof RESUME_VERSIONS)[number];

/** One resume drawn as a page: a name bar, a summary, three lines of work, and the skills. */
function ResumePage({ version, good }: { version: Version; good: boolean }) {
  const Mark = good ? Check : X;
  return (
    <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-8">
      <div aria-hidden="true" className="flex items-center gap-4 border-b border-line pb-5">
        <span className="h-12 w-12 rounded-full bg-sand" />
        <span className="grid gap-2">
          <span className="h-3 w-36 rounded-full bg-ink/80" />
          <span className="h-2.5 w-24 rounded-full bg-ink/20" />
        </span>
      </div>
      <p className="s-eyebrow mt-6 text-ink/70">Summary</p>
      <p className="mt-2 leading-relaxed text-ink">{version.summary}</p>
      <p className="s-eyebrow mt-6 text-ink/70">Experience</p>
      <ul className="mt-3 grid gap-3">
        {version.lines.map((line) => (
          <li key={line} className="flex items-start gap-3 leading-relaxed text-ink">
            <span
              className={cn(
                "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                good ? "bg-leaf text-white" : "bg-forge/15 text-forge-deep",
              )}
            >
              <Mark aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
            </span>
            {line}
          </li>
        ))}
      </ul>
      <p className="s-eyebrow mt-6 text-ink/70">Skills</p>
      <p className="mt-2 text-sm leading-relaxed text-graphite">{version.skills}</p>
    </div>
  );
}

/**
 * The resume, in a colored panel: the rules on the left, and on the right
 * one resume before and after a review, playing as tabs.
 */
export function HuntResume() {
  const tabs = RESUME_VERSIONS.map((version, index) => ({
    id: `resume-${version.id}`,
    label: version.label,
    content: <ResumePage version={version} good={index > 0} />,
  }));

  return (
    <PanelSection id="resume" joined>
      <div className={`${panelStyles("amber")} grid gap-10 xl:grid-cols-[0.8fr_1.2fr] xl:items-center xl:gap-14`}>
        <div>
          <PanelHeading eyebrow="1 · The resume" title="Ten seconds to be read." />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
            A recruiter looks at a resume for a few seconds. You build yours from the real work you ship here, and a
            mentor reviews it line by line until it is ready.
          </p>
          <ul className="mt-8 grid gap-3">
            {RESUME_RULES.map((rule) => (
              <CheckItem key={rule}>{rule}</CheckItem>
            ))}
          </ul>
        </div>
        <AutoTabs label="Resume versions" tabs={tabs} seconds={7} />
      </div>
    </PanelSection>
  );
}
