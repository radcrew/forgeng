import { Check } from "lucide-react";

import { Container, Section } from "@components/site/ui";
import type { SkillDetail, SkillSample } from "@constants/site";

/** One real piece of work: code in a dark editor, or words in a message card. */
function SampleCard({ sample }: { sample: SkillSample }) {
  if (sample.kind === "message") {
    return (
      <figure className="rounded-[2rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-9">
        <figcaption className="s-eyebrow flex items-center gap-2 text-ink/55">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-forge" />
          {sample.label}
        </figcaption>
        <blockquote className="u-title mt-6 text-2xl leading-snug text-ink sm:text-[1.75rem]">{sample.text}</blockquote>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-[2rem] bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(11,12,14,0.6)]">
      <figcaption className="flex items-center gap-3 border-b border-white/10 px-6 py-4">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        <span className="font-mono text-xs text-white/55">{sample.file}</span>
      </figcaption>
      <pre className="overflow-x-auto px-6 py-5 font-mono text-[0.8rem] leading-7 text-white/85">
        <code>{sample.lines.join("\n")}</code>
      </pre>
    </figure>
  );
}

/** What a student can do afterwards, beside one real piece of work, in a second colored panel. */
export function SkillWork({ detail, panel }: { detail: SkillDetail; panel: string }) {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className={`grid gap-10 rounded-[2.5rem] p-6 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14 lg:p-14 ${panel}`}>
          <div>
            <p className="s-eyebrow text-ink">What you will do</p>
            <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Real work, not exercises.</h2>
            <ul className="mt-8 grid gap-3">
              {detail.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 font-medium text-ink">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink/90 text-paper">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
          <SampleCard sample={detail.sample} />
        </div>
      </Container>
    </Section>
  );
}
