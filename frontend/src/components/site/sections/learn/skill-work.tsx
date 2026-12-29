import { CheckItem, PanelHeading, PanelSection, panelStyles } from "@components/site/ui";
import type { PanelColor, SkillDetail, SkillSample } from "@constants/site";

/** One sample piece of work: code in a dark editor, or words in a message card. */
function SampleCard({ sample }: { sample: SkillSample }) {
  if (sample.kind === "message") {
    return (
      <figure className="rounded-[2rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-9">
        <figcaption className="s-eyebrow flex items-center gap-2 text-ink/70">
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
export function SkillWork({ detail, color }: { detail: SkillDetail; color: PanelColor }) {
  return (
    <PanelSection>
      <div className={`${panelStyles(color)} grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14`}>
        <div>
          <PanelHeading eyebrow="What you will do" title="Real work, not exercises." />
          <ul className="mt-8 grid gap-3">
            {detail.outcomes.map((outcome) => (
              <CheckItem key={outcome}>{outcome}</CheckItem>
            ))}
          </ul>
        </div>
        <SampleCard sample={detail.sample} />
      </div>
    </PanelSection>
  );
}
