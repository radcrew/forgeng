import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, GraduationCap, HandCoins, MessagesSquare } from "lucide-react";

import { Accent, Container, LogoStrip, SampleNote, Section, SectionHeading } from "@components/site/ui";
import { HELP_WAYS, SUPPORT_LINK, SUPPORTERS } from "@constants/site";

// One tint and icon per way, written out in full so Tailwind can see them.
const LOOKS = [
  { icon: HandCoins, panel: "bg-glow", mark: "bg-forge text-ink" },
  { icon: MessagesSquare, panel: "bg-tint-mint", mark: "bg-quench-deep text-paper" },
  { icon: BriefcaseBusiness, panel: "bg-tint-blue", mark: "bg-ink text-paper" },
  { icon: GraduationCap, panel: "bg-tint-violet", mark: "bg-ink text-paper" },
];

/** For visitors who are not students: four clear ways to help. */
export function Help() {
  return (
    <Section tone="white" id="help">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="For supporters"
          title={
            <>
              Help forge the next <Accent>engineer.</Accent>
            </>
          }
          intro="Students never pay tuition. Supporters make that possible, with funding, time, or a first role."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {HELP_WAYS.map((way, index) => {
            const { icon: Icon, panel, mark } = LOOKS[index];
            return (
              <li key={way.title}>
                <Link
                  href={SUPPORT_LINK.href}
                  className={`group flex h-full flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${panel}`}
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${mark}`}>
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="u-title mt-8 text-2xl text-ink">{way.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-graphite">{way.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-ink">
                    {way.action}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 border-t border-line pt-12">
          <LogoStrip label="Backed by supporters and partners" items={SUPPORTERS} />
          <div className="mt-6 text-center">
            <SampleNote>Sample names</SampleNote>
          </div>
        </div>
      </Container>
    </Section>
  );
}
