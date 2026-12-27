"use client";

import { Flame, Plus, Search } from "lucide-react";
import { useState } from "react";

import { Container, Section } from "@components/site/ui";
import { CONTACT_EMAIL, FAQ_TOPICS, type Question } from "@constants/site";

/** One question that opens in place. Questions people ask most carry a small heat mark. */
function QuestionItem({ item, open }: { item: Question; open: boolean }) {
  return (
    <li>
      <details className="group" open={open || undefined}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
          <span>
            {item.top && (
              <span className="mb-2 flex w-fit items-center gap-1.5 rounded-full bg-glow/70 px-2.5 py-1 text-xs font-semibold text-forge-deep">
                <Flame aria-hidden="true" className="h-3.5 w-3.5" />
                Asked often
              </span>
            )}
            <span className="u-title block text-xl text-ink sm:text-2xl">{item.question}</span>
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform group-open:rotate-45 motion-reduce:transition-none">
            <Plus aria-hidden="true" className="h-5 w-5" />
          </span>
        </summary>
        <p className="max-w-2xl pb-6 text-lg leading-relaxed text-graphite">{item.answer}</p>
      </details>
    </li>
  );
}

/**
 * Every question, grouped by topic, with a search box that filters as you
 * type. While searching, the matching answers open, so they can be read at once.
 */
export function FaqLibrary() {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const matches = (item: Question) =>
    !words || `${item.question} ${item.answer}`.toLowerCase().includes(words);
  const topics = FAQ_TOPICS.map((topic) => ({ ...topic, questions: topic.questions.filter(matches) })).filter(
    (topic) => topic.questions.length > 0,
  );
  const found = topics.reduce((count, topic) => count + topic.questions.length, 0);

  return (
    <Section tight className="bg-transparent">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <label className="flex items-center gap-3 rounded-full bg-white/80 px-5 py-3 ring-1 ring-white focus-within:ring-2 focus-within:ring-ink">
              <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-ink/70" />
              <span className="sr-only">Search the questions</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the questions"
                className="w-full bg-transparent text-ink outline-none placeholder:text-ink/45"
              />
            </label>
            <nav aria-label="Topics" className="mt-5">
              <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {/* Only the topics a search leaves on the page, so every link has somewhere to go. */}
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      className="block rounded-full bg-white/60 px-4 py-2 text-sm font-semibold text-ink ring-1 ring-white transition-colors hover:bg-white lg:bg-transparent lg:ring-0 lg:hover:bg-white/70"
                    >
                      {topic.topic}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-14">
            {topics.map((topic) => (
              <section key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-title`} className="scroll-mt-28">
                <h2 id={`${topic.id}-title`} className="s-eyebrow text-ink/70">
                  {topic.topic}
                </h2>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {topic.questions.map((item) => (
                    <QuestionItem key={item.question} item={item} open={Boolean(words)} />
                  ))}
                </ul>
              </section>
            ))}

            {topics.length === 0 && (
              <p className="rounded-[2rem] bg-white/80 p-8 text-lg leading-relaxed text-graphite">
                No question matches &ldquo;{query.trim()}&rdquo;. Write to us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
                  {CONTACT_EMAIL}
                </a>
                , and we will answer.
              </p>
            )}
          </div>
        </div>

        {/* Always in the page, so screen readers announce each change of the results.
            It sits outside the list, so it adds no space after the last topic. */}
        <p role="status" className="sr-only">
          {words ? `${found} ${found === 1 ? "question matches" : "questions match"} your search.` : ""}
        </p>
      </Container>
    </Section>
  );
}
