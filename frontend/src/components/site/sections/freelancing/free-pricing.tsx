import { Container, Section } from "@components/site/ui";
import { PRICING_MODELS } from "@constants/site";

/** Three ways to price the work, in a second colored panel, each with when it fits. */
export function FreePricing() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="rounded-[2.5rem] bg-panel-sky p-6 sm:p-10 lg:p-14">
          <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:gap-14">
            <div>
              <p className="s-eyebrow text-ink">Pricing your work</p>
              <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">Pick the right deal.</h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              The way you charge should fit the work. A clear deal protects you and the client, and keeps the
              project calm.
            </p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {PRICING_MODELS.map(({ title, fits, tip, icon: Icon }) => (
              <li key={title} className="flex flex-col rounded-[1.75rem] bg-white/85 p-6 ring-1 ring-white sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-paper">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="u-title mt-6 text-2xl text-ink">{title}</h3>
                <p className="mt-6 text-sm font-semibold text-ink/55">When it fits</p>
                <p className="mt-1 flex-1 leading-relaxed text-ink">{fits}</p>
                <p className="mt-6 rounded-2xl bg-sand px-4 py-3 text-sm leading-relaxed text-ink">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
