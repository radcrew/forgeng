import { Container, Section } from "@components/site/ui";
import { EDGE_CASES, EDGE_FIELD } from "@constants/site";

/** An edge case pinned to the field, as a small tag with a red dot. */
function Pin({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-[0_12px_24px_-16px_rgba(11,12,14,0.5)]">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-forge" />
      {text}
    </li>
  );
}

/**
 * Edge cases, in a second colored panel: one ordinary input field with
 * every way it can go wrong pinned around it.
 */
export function MindEdges() {
  const top = EDGE_CASES.slice(0, 4);
  const bottom = EDGE_CASES.slice(4);

  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="grid gap-10 rounded-[2.5rem] bg-panel-amber p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14 lg:p-14">
          <div>
            <p className="s-eyebrow text-ink">2 · Edge cases</p>
            <h2 className="u-display mt-6 text-4xl leading-[1.04] text-ink sm:text-5xl">The happy path is the easy part.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
              Real users press twice, paste strange things, and lose their connection. Strong engineers list what can go
              wrong first, then build for it, and test it.
            </p>
          </div>

          <figure className="rounded-[2rem] bg-white/50 p-6 ring-1 ring-white/70 sm:p-10">
            <ul className="flex flex-wrap justify-center gap-2">
              {top.map((text) => (
                <Pin key={text} text={text} />
              ))}
            </ul>
            <div className="mx-auto my-8 max-w-sm rounded-2xl bg-white p-5 shadow-[0_30px_60px_-30px_rgba(11,12,14,0.5)] ring-2 ring-forge/60">
              <figcaption className="text-sm font-semibold text-graphite">{EDGE_FIELD.label}</figcaption>
              <div className="mt-2 flex gap-2">
                <p className="flex-1 rounded-xl border border-line bg-paper-sunk px-4 py-3 font-mono text-ink">{EDGE_FIELD.value}</p>
                <p className="rounded-xl bg-ink px-4 py-3 font-semibold text-paper">Apply</p>
              </div>
            </div>
            <ul className="flex flex-wrap justify-center gap-2">
              {bottom.map((text) => (
                <Pin key={text} text={text} />
              ))}
            </ul>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
