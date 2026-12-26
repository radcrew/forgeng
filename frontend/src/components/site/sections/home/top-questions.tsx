import { Plus } from "lucide-react";

import { Accent, ButtonLink, Container, Section, SectionHeading, Shape } from "@components/site/ui";
import { TOP_QUESTIONS } from "@constants/site";

/**
 * The last doubts before someone applies. Built on <details>, so it opens and
 * closes without JavaScript and works with the keyboard.
 */
export function TopQuestions() {
  return (
    <Section>
      <Shape kind="sphere" color="sky" size={8} className="bottom-4 left-[22%]" />
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  Before you <Accent>apply.</Accent>
                </>
              }
              intro="The questions we hear most. There are more answers, for students and for supporters, on the FAQ page."
            />
            <ButtonLink href="/faq" variant="outline" arrow className="mt-8">
              Read all questions
            </ButtonLink>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {TOP_QUESTIONS.map((item) => (
              <li key={item.question}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                    <span className="u-title text-xl text-ink sm:text-2xl">{item.question}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform group-open:rotate-45 motion-reduce:transition-none">
                      <Plus aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-lg leading-relaxed text-graphite">{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
