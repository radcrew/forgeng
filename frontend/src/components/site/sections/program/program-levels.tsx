import { Accent, Container, Drift, SampleNote, Section, SectionHeading } from "@components/site/ui";
import { PROGRAM_LEVELS, type ProgramLevel } from "@constants/site";

/** A strip of metal in the level's temper color, lit from the top left. */
function TemperSwatch({ level }: { level: ProgramLevel }) {
  const [light, middle, dark] = level.colors;
  return (
    <div
      className="relative h-28 overflow-hidden rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
      style={{ background: `linear-gradient(150deg, ${light} 0%, ${middle} 45%, ${dark} 100%)` }}
    >
      {/* A soft band of reflected light, as on polished steel. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-[18%] w-1/4 -skew-x-12 bg-gradient-to-r from-white/0 via-white/35 to-white/0"
      />
      <span className="s-eyebrow absolute bottom-4 left-5 rounded-full bg-white/85 px-2.5 py-1 text-ink">
        {level.temper}
      </span>
    </div>
  );
}

/**
 * The four levels, named after the colors steel shows as a smith tempers
 * it. One bar runs through all four colors, so the scale reads as one
 * journey from pale straw to the steel blue of the Forgeng mark.
 */
export function ProgramLevels() {
  const scale = PROGRAM_LEVELS.map((level) => level.colors[1]).join(", ");

  return (
    <Section id="levels" className="isolate scroll-mt-24">
      <Drift shape="bar" size={12} depth="far" delay={2} className="top-24 left-[5%]" />
      <Drift shape="disc" size={8} delay={8} className="top-20 right-[7%]" />

      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading
            align="center"
            title={
              <>
                Tempered one <Accent>level</Accent> at a time.
              </>
            }
            intro="When a smith tempers steel, its color shows how far it has come, from pale straw to deep blue. Our four levels follow the same scale."
          />
          <SampleNote>Sample levels and lengths, until the first cohort starts</SampleNote>
        </div>
      </Container>

      <Container size="wide" className="mt-14">
        <div
          aria-hidden="true"
          className="mx-2 hidden h-2 rounded-full lg:block"
          style={{ background: `linear-gradient(90deg, ${scale})` }}
        />
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-6 xl:grid-cols-4">
          {PROGRAM_LEVELS.map((level, index) => (
            // The cards share their rows, so the titles, texts, and lists line up across them.
            <li
              key={level.title}
              className="row-span-5 grid grid-rows-subgrid gap-0 rounded-[2rem] bg-white/80 p-3 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white"
            >
              <TemperSwatch level={level} />
              <div className="contents [&>*]:mx-4 sm:[&>*]:mx-5">
                <p className="s-eyebrow pt-6 text-ink/70">
                  <span className="u-nums">Level {String(index + 1).padStart(2, "0")}</span>
                  <span className="mx-2 text-ink/25">·</span>
                  {level.weeks}
                </p>
                <h3 className="u-display s-h3 mt-3 text-ink">{level.title}</h3>
                <p className="mt-3 mb-6 leading-relaxed text-graphite">{level.text}</p>
                <dl className="mb-5 grid content-start gap-3 border-t border-ink/10 pt-5 text-sm">
                  {(
                    [
                      ["You build", level.build],
                      ["Review", level.review],
                      ["Unlocks", level.unlocks],
                    ] as const
                  ).map(([term, value]) => (
                    <div key={term} className="grid grid-cols-[5.5rem_1fr] gap-3">
                      <dt className="font-semibold text-ink/70">{term}</dt>
                      <dd className="font-medium text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
