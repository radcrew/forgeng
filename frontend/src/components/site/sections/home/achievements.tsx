import { Container, SampleNote, Section } from "@components/site/ui";
import { ACHIEVEMENTS } from "@constants/site";

/** What the forge has done so far, as large numbers in the brand color. */
export function Achievements() {
  return (
    <Section spacing="tight" className="border-y border-line">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="s-eyebrow text-ink/55">The forge so far</h2>
          <SampleNote>Sample numbers</SampleNote>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item) => (
            // The label comes first for screen readers ("graduates forged: 64")
            // and is shown under the number.
            <div key={item.label} className="flex flex-col-reverse">
              <dt className="mt-2 max-w-[14rem] leading-snug text-graphite">{item.label}</dt>
              <dd className="u-display u-nums text-6xl text-forge-deep sm:text-7xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
