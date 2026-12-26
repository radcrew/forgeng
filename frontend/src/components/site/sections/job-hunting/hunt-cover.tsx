import { Container, Section } from "@components/site/ui";
import { COVER_LETTER, COVER_POST, COVER_RULES } from "@constants/site";

/** A small numbered marker that ties a line of the letter to a need in the job post. */
function Mark({ n }: { n: number }) {
  return (
    <span className="u-nums inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forge text-xs font-bold text-ink">
      {n}
    </span>
  );
}

/**
 * The cover letter, in a second colored panel: a job post and a letter
 * written for it, where each numbered line answers the same numbered need.
 */
export function HuntCover() {
  return (
    <Section id="cover-letter" className="scroll-mt-24 pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="rounded-[2.5rem] bg-panel-teal p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="s-eyebrow text-ink">2 · The cover letter</p>
              <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Tailored, not copied.</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
                A good cover letter answers the job post, point by point, with proof. Short, clear, and written for
                one company.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {COVER_RULES.map((rule) => (
                <li key={rule} className="rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-ink">
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[1.75rem] bg-white/60 p-6 ring-1 ring-white/70 sm:p-8">
              <p className="s-eyebrow text-ink/55">The job post</p>
              <p className="u-title mt-4 text-2xl text-ink">{COVER_POST.title}</p>
              <p className="mt-6 text-sm font-semibold text-ink/60">What we need</p>
              <ol className="mt-3 grid gap-3">
                {COVER_POST.needs.map((need, index) => (
                  <li key={need} className="flex items-start gap-3 font-medium leading-relaxed text-ink">
                    <Mark n={index + 1} />
                    {need}
                  </li>
                ))}
              </ol>
            </div>

            <figure className="rounded-[1.75rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)] sm:p-8">
              <figcaption className="s-eyebrow text-ink/55">Your cover letter</figcaption>
              <div className="mt-5 grid gap-4">
                {COVER_LETTER.map((part) => (
                  <p key={part.text} className="flex items-start gap-3 text-lg leading-relaxed text-ink">
                    {part.mark && <Mark n={part.mark} />}
                    <span>{part.text}</span>
                  </p>
                ))}
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </Section>
  );
}
