import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  Accent,
  AwardBadge,
  BadgeGradients,
  ButtonLink,
  Container,
  SampleNote,
  SectionHeading,
  Shape,
} from "@components/site/ui";
import { CREDENTIALS, GIVE_BACK_LOOP, GRADUATES, OUTCOMES, type Graduate } from "@constants/site";

/** A link that leaves the site, with a note for screen readers. */
function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-paper transition-colors hover:border-forge hover:text-forge"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** A real graduate with a verified badge and links to check it. */
function GraduateCard({ graduate }: { graduate: Graduate }) {
  return (
    <article className="flex flex-col gap-6 rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10 sm:flex-row sm:items-center sm:p-7">
      <AwardBadge shape="hex" tone="navy" top="Toptal" title="Top 3% Talent" className="w-28 shrink-0 sm:w-28" />
      <div>
        <p className="s-eyebrow text-forge">Graduate, now a mentor</p>
        <h4 className="u-title mt-2 text-2xl text-paper">{graduate.name}</h4>
        <p className="mt-1 text-white/70">{graduate.role}</p>
        <p className="mt-1 text-sm text-white/50">{graduate.badge}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <OutLink href={graduate.verified}>Verified resume</OutLink>
          <OutLink href={graduate.portfolio}>Portfolio</OutLink>
        </div>
      </div>
    </article>
  );
}

/**
 * The high point of the page: what students become. Large figures, real
 * graduates with verified badges, the credentials they go after, and the
 * circle of giving back that keeps the forge running.
 */
export function Outcomes() {
  return (
    <section aria-labelledby="outcomes-title" className="s-on-dark relative isolate overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <span aria-hidden="true" className="s-ember-glow absolute inset-0 -z-10" />
      <Shape kind="cube" color="amber" size={6} className="top-[46%] -left-10 lg:hidden xl:block" />
      <Shape kind="sphere" color="forge" size={8} reverse className="-right-14 bottom-[30%]" />
      <BadgeGradients />

      <Container size="wide">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="ink"
            eyebrow="After the forge"
            title={
              <span id="outcomes-title">
                Forged here. <Accent>Trusted everywhere.</Accent>
              </span>
            }
            intro="Graduates leave with shipped work and credentials that employers and elite networks recognize. Some of them come back to forge the next cohort."
          />
          <SampleNote className="self-start bg-white/10 text-white/80 lg:self-auto">Sample numbers</SampleNote>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-white/10 py-12 lg:grid-cols-4">
          {OUTCOMES.map((item) => (
            // The label comes first for screen readers and is shown under the number.
            <div key={item.label} className="flex flex-col-reverse">
              <dt className="mt-3 max-w-[15rem] leading-snug text-white/65">{item.label}</dt>
              <dd className="u-display u-nums s-molten text-6xl sm:text-7xl xl:text-8xl">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 xl:grid-cols-[1fr_1.1fr] xl:gap-16">
          <div>
            <h3 className="s-eyebrow text-white/55">Graduate spotlight</h3>
            <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-1">
              {GRADUATES.map((graduate) => (
                <GraduateCard key={graduate.name} graduate={graduate} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="s-eyebrow text-white/55">Credentials our graduates go after</h3>
            <ul className="mt-6 grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 rounded-3xl bg-white/[0.03] px-4 py-10 ring-1 ring-white/10 sm:grid-cols-4">
              {CREDENTIALS.map((credential) => (
                <li key={`${credential.issuer}-${credential.name}`}>
                  <AwardBadge
                    shape={credential.shape}
                    tone={credential.tone}
                    top={credential.issuer}
                    title={credential.name}
                  />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              Credential names belong to their issuers. Forgeng is not affiliated with them.
            </p>
          </div>
        </div>

        <div className="mt-20 rounded-[2rem] bg-white/[0.05] p-6 ring-1 ring-white/10 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h3 className="u-display text-3xl leading-tight sm:text-4xl">
                Forged here, now <Accent>forging others.</Accent>
              </h3>
              <p className="mt-4 leading-relaxed text-white/65">
                Graduates fund seats, mentor, and choose the next cohort. The forge runs on the
                people it made.
              </p>
            </div>
            <ButtonLink href="/about" variant="light" arrow className="self-start lg:self-auto">
              Meet the people who run it
            </ButtonLink>
          </div>

          <ol className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {GIVE_BACK_LOOP.map((stage, index) => (
              <li key={stage.title} className="relative flex items-center gap-4 rounded-2xl bg-white/[0.06] p-5">
                <span className="u-nums flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forge font-bold text-ink">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-semibold text-paper">{stage.title}</span>
                  <span className="block text-sm text-white/60">{stage.text}</span>
                </span>
                {index < GIVE_BACK_LOOP.length - 1 && (
                  <ArrowRight aria-hidden="true" className="absolute top-1/2 -right-3 z-10 hidden h-5 w-5 -translate-y-1/2 text-forge xl:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
