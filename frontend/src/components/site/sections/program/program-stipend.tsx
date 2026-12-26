import { Check } from "lucide-react";

import { Accent, Container, Section } from "@components/site/ui";
import { STIPEND_FACTS, STIPEND_RULES } from "@constants/site";

/** The stipend in one dark panel: what it is on the left, how to keep it on the right. */
export function ProgramStipend() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="s-on-dark grid gap-12 rounded-[2rem] bg-ink px-6 py-14 text-paper sm:px-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="s-eyebrow text-white/55">The stipend</p>
            <h2 className="u-display mt-5 text-4xl leading-[1.04] text-balance sm:text-5xl">
              A stipend, so you can <Accent>focus.</Accent>
            </h2>
            <ul className="mt-8 grid gap-3">
              {STIPEND_FACTS.map((fact) => (
                <li key={fact} className="flex items-start gap-3 text-lg text-white/80">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forge text-ink">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="s-eyebrow text-white/55">Three rules to keep it</h3>
            <ol className="mt-5 grid gap-3">
              {STIPEND_RULES.map((rule, index) => (
                <li key={rule.title} className="flex gap-5 rounded-3xl bg-white/[0.07] p-6">
                  <span className="u-display u-nums text-3xl text-forge">{index + 1}</span>
                  <div>
                    <p className="u-title text-xl">{rule.title}</p>
                    <p className="mt-1 leading-relaxed text-white/70">{rule.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
