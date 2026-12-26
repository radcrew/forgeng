"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Container, Section } from "@components/site/ui";
import { GUIDE_AUDIENCES, GUIDES, type Guide, type GuideAudience } from "@constants/site";
import { cn } from "@utils";

type Filter = GuideAudience | "Everyone";

const FILTERS: Filter[] = ["Everyone", ...GUIDE_AUDIENCES];

/**
 * One guide drawn as a blueprint. Its steps open in place, and a small title
 * block in the corner, as on an engineering drawing, gives the sheet number,
 * the reading time, and who it is for.
 */
function GuideSheet({ guide, sheet }: { guide: Guide; sheet: number }) {
  return (
    <li className="s-blueprint overflow-hidden rounded-[2rem] text-white shadow-[0_30px_70px_-40px_rgba(31,79,174,0.8)]">
      <details className="group">
        <summary className="flex cursor-pointer list-none flex-col p-7 sm:p-8 [&::-webkit-details-marker]:hidden">
          <span className="flex items-start justify-between gap-4">
            <span className="font-mono text-xs tracking-widest text-white/60">
              SHEET {String(sheet).padStart(2, "0")}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 transition-transform duration-300 group-open:rotate-45">
              <Plus aria-hidden="true" className="h-4 w-4" />
            </span>
          </span>
          <h2 className="u-title mt-10 text-2xl leading-tight">{guide.title}</h2>
          <span className="mt-3 leading-relaxed text-white/75">{guide.summary}</span>
          <span className="sr-only">Show the steps</span>
        </summary>
        <ol className="mx-7 mb-2 border-t border-dashed border-white/30 pt-5 sm:mx-8">
          {guide.steps.map((step, index) => (
            <li key={step} className="flex gap-4 py-2 leading-relaxed">
              <span className="font-mono text-sm text-white/55">{String(index + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </details>
      <dl className="mx-7 mb-7 grid grid-cols-2 border border-white/35 font-mono text-[0.7rem] tracking-wider text-white/70 uppercase sm:mx-8 sm:mb-8">
        <div className="border-r border-white/35 px-3 py-2">
          <dt className="sr-only">Reading time</dt>
          <dd>{guide.minutes} min read</dd>
        </div>
        <div className="px-3 py-2">
          <dt className="sr-only">For</dt>
          <dd>{guide.audience}</dd>
        </div>
      </dl>
    </li>
  );
}

/** Every guide as a blueprint card, with buttons to show the guides for one audience. */
export function GuideLibrary() {
  const [filter, setFilter] = useState<Filter>("Everyone");
  const shown = GUIDES.filter((guide) => filter === "Everyone" || guide.audience === filter);

  return (
    <Section className="bg-transparent pt-4 sm:pt-6 lg:pt-8">
      <Container>
        <div role="group" aria-label="Show guides for" className="flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold ring-1 transition-colors",
                filter === option ? "bg-ink text-paper ring-ink" : "bg-white/70 text-ink ring-white hover:bg-white",
              )}
            >
              {option}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 sm:max-lg:[&>li:last-of-type:nth-of-type(odd)]:col-span-2">
          {shown.map((guide) => (
            <GuideSheet key={guide.title} guide={guide} sheet={GUIDES.indexOf(guide) + 1} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
