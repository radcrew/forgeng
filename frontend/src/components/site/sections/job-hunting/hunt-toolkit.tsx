import { Container, Section } from "@components/site/ui";
import { HUNT_TOOLKIT } from "@constants/site";

/** Everything else in the job hunt, as six cards on one colored panel. */
export function HuntToolkit() {
  return (
    <Section id="toolkit" className="scroll-mt-24 pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="rounded-[2.5rem] bg-panel-sky p-6 sm:p-10 lg:p-14">
          <p className="s-eyebrow text-ink">4 · To the offer</p>
          <h2 className="u-display mt-6 max-w-2xl text-4xl leading-[1.04] text-ink sm:text-5xl">
            Everything else, from your profile to the offer.
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HUNT_TOOLKIT.map(({ title, text, icon: Icon }) => (
              <li key={title} className="rounded-[1.75rem] bg-white/85 p-6 ring-1 ring-white sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-paper">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="u-title mt-6 text-xl text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
