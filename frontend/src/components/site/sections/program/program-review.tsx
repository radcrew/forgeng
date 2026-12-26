import { Check } from "lucide-react";

import { Accent, Container, Drift, Section, SectionHeading } from "@components/site/ui";

const POINTS = [
  "A mentor reviews every pull request within a day.",
  "Each comment says why, not only what to change.",
  "You fix it, ship it, and remember it next time.",
];

// The lines of the example change. `-` is removed, `+` is added.
const DIFF = [
  { mark: " ", code: "export function cartTotal(items: Item[]) {" },
  { mark: "-", code: "  const subtotal = round(sum(items));" },
  { mark: "+", code: "  const subtotal = sum(items);" },
  { mark: " ", code: "  return round(subtotal * (1 + TAX_RATE));" },
  { mark: " ", code: "}" },
];

const LINE_STYLES: Record<string, string> = {
  "-": "bg-[#f0531c]/15 text-[#ffb59a]",
  "+": "bg-[#2f9e6b]/20 text-[#9fe3c2]",
  " ": "text-white/60",
};

/** An example code review, drawn as a dark editor card with one comment thread. */
function ReviewCard() {
  return (
    <figure className="overflow-hidden rounded-[2rem] bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(11,12,14,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
        <p className="font-semibold">Round the total after tax</p>
        <span className="flex items-center gap-1.5 rounded-full bg-[#2f9e6b]/20 px-3 py-1 text-xs font-semibold text-[#9fe3c2]">
          <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
          Approved
        </span>
      </div>
      <p className="border-b border-white/10 px-6 py-3 font-mono text-xs text-white/50">src/cart/total.ts</p>
      <pre className="overflow-x-auto py-3 font-mono text-[0.8rem] leading-7">
        {DIFF.map((line, index) => (
          <code key={index} className={`block px-6 ${LINE_STYLES[line.mark]}`}>
            <span aria-hidden="true" className="mr-4 inline-block w-3 select-none opacity-60">
              {line.mark}
            </span>
            {line.code}
          </code>
        ))}
      </pre>
      <div className="space-y-3 border-t border-white/10 p-5 sm:p-6">
        <p className="rounded-2xl bg-white/[0.07] p-4 text-sm leading-relaxed">
          <span className="block text-xs font-semibold text-forge">Mentor</span>
          Round once, at the end. Rounding the subtotal first can make the total a cent off. Can you
          add a test for it?
        </p>
        <p className="ml-8 rounded-2xl bg-white/[0.07] p-4 text-sm leading-relaxed">
          <span className="block text-xs font-semibold text-panel-sky">You</span>
          Fixed, and added a test with three items that used to be a cent off.
        </p>
      </div>
      <figcaption className="sr-only">An example of a code review with one comment and a reply.</figcaption>
    </figure>
  );
}

/** How reviews work, beside an example review. */
export function ProgramReview() {
  return (
    <Section className="isolate">
      <Drift shape="rivet" size={3} delay={4} className="right-[4%] bottom-16" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Reviews"
              title={
                <>
                  Every line gets a second pair of <Accent>eyes.</Accent>
                </>
              }
              intro="Reviews are where most of the learning happens. They are honest, quick, and always explain the reason."
            />
            <ul className="mt-8 grid gap-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 font-medium text-ink">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink/90 text-paper">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <ReviewCard />
        </div>
      </Container>
    </Section>
  );
}
