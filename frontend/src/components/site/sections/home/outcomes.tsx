import Image from "next/image";
import { ArrowRight } from "lucide-react";

import {
  Accent,
  ButtonLink,
  Container,
  Glow,
  SampleNote,
  Section,
  SectionHeading,
  Shape,
  ToptalBadge,
} from "@components/site/ui";
import { CREDENTIALS, GIVE_BACK_LOOP, GRADUATES, OUTCOMES } from "@constants/site";

/**
 * The high point of the page: what students become. It stays on the cream
 * page and carries on from the colored step panels above: the numbers, the
 * graduates who reached Toptal's top 3%, the certifications graduates go
 * after, and the circle of giving back that keeps the forge running.
 */
export function Outcomes() {
  return (
    <Section id="after-the-forge">
      <Glow color="amber" className="top-40 -left-40 h-[36rem] w-[36rem]" />
      <Glow color="sky" className="top-[45%] -right-48 h-[34rem] w-[34rem]" />
      <Shape kind="stairs" color="forge" size={22} className="top-10 -right-16" />
      <Shape kind="cube" color="teal" size={10} blur reverse className="top-[52%] -left-20" />

      <Container>
        <SectionHeading
          align="center"
          eyebrow="After the forge"
          title={
            <>
              Forged here. <Accent>Trusted everywhere.</Accent>
            </>
          }
          intro="Graduates leave with shipped work, senior references, and credentials that open doors. Some of them come back to forge the next cohort."
        />

        <div className="mt-14 rounded-[2rem] bg-white/80 p-2 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {OUTCOMES.map((item, index) => (
              // The label comes first for screen readers and is shown under the number.
              <div
                key={item.label}
                className={`flex flex-col-reverse justify-end p-6 sm:p-8 ${index % 2 === 1 ? "border-l border-line" : ""} ${index > 1 ? "border-t border-line lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="mt-3 max-w-[14rem] leading-snug text-graphite">{item.label}</dt>
                <dd className="u-display u-nums text-5xl text-ink sm:text-6xl xl:text-7xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-4 text-center">
          <SampleNote>Sample numbers</SampleNote>
        </div>

        {/* Real graduates, with the badge Toptal gives its members. */}
        <article className="relative mt-16 overflow-hidden rounded-[2rem] bg-panel-amber p-6 sm:p-10 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="max-w-xl">
              <p className="s-eyebrow text-ink">Graduate spotlight</p>
              <h3 className="u-display mt-5 text-4xl leading-[1.04] text-ink sm:text-5xl">
                From first task to Toptal&apos;s top 3%.
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">
                Toptal accepts about three in every hundred engineers who apply. Two of our
                graduates passed its full screening, and both now mentor new cohorts here.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {GRADUATES.map((graduate) => (
                  <li key={graduate.name} className="rounded-2xl bg-white/55 px-5 py-4">
                    <p className="u-title text-lg text-ink">{graduate.name}</p>
                    <p className="mt-1 text-sm text-ink/70">{graduate.role}</p>
                    <p className="mt-2 text-xs font-bold tracking-[0.12em] text-forge-deep uppercase">Graduate, now a mentor</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center gap-4 pb-10 text-[13px] sm:gap-6 sm:text-[17px] lg:pb-8 lg:text-[19px]">
              {GRADUATES.map((graduate, index) => (
                <ToptalBadge
                  key={graduate.name}
                  variant={graduate.badge}
                  className={index === 0 ? "-rotate-6" : "translate-y-8 rotate-6"}
                />
              ))}
            </div>
          </div>
        </article>

        {/* Official badge artwork for certifications graduates go after. */}
        <article className="mt-6 rounded-[2rem] bg-white/80 p-6 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-10 lg:p-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="s-eyebrow text-ink/55">Beyond the forge</p>
              <h3 className="u-display mt-5 text-4xl leading-[1.04] text-ink sm:text-5xl">
                Certifications that open doors.
              </h3>
            </div>
            <p className="max-w-md leading-relaxed text-graphite">
              The work you ship here is the preparation. Graduates go on to earn the certifications
              employers look for, on cloud, containers, and data.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4">
            {CREDENTIALS.map((credential) => (
              <li key={credential.image} className="group flex flex-col items-center text-center">
                <Image
                  src={credential.image}
                  alt={`${credential.issuer} ${credential.name} badge`}
                  width={320}
                  height={320}
                  className="h-28 w-28 object-contain transition-transform duration-300 group-hover:-translate-y-1.5 sm:h-32 sm:w-32 lg:h-36 lg:w-36"
                />
                <p className="mt-4 text-sm font-semibold text-ink">{credential.issuer}</p>
                <p className="mt-0.5 max-w-[12rem] text-sm leading-snug text-graphite">{credential.name}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 border-t border-line pt-6 text-xs leading-relaxed text-steel">
            Badges are the official artwork of each issuer and belong to them. Forgeng is not
            affiliated with any issuer.
          </p>
        </article>

        {/* The circle of giving back, in one contained dark panel. */}
        <article className="s-on-dark relative mt-6 overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-paper sm:px-12 sm:py-20">
          <Shape kind="stairs" color="teal" size={14} className="top-1/2 left-10 -translate-y-1/2 md:hidden xl:block" />
          <Shape kind="hex" color="amber" size={11} reverse className="top-1/2 right-12 -translate-y-1/2 md:hidden xl:block" />
          <div className="relative mx-auto max-w-2xl">
            <p className="s-eyebrow text-white/55">Paid forward</p>
            <h3 className="u-display mt-5 text-4xl leading-[1.04] sm:text-5xl">
              Forged here, now <Accent>forging others.</Accent>
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Graduates fund seats, mentor, and choose the next cohort. The forge runs on the people
              it made.
            </p>
          </div>
          <ol className="relative mx-auto mt-10 flex max-w-4xl flex-col items-center justify-center gap-3 sm:grid sm:max-w-md sm:grid-cols-2 sm:justify-items-center lg:flex lg:max-w-4xl lg:flex-row">
            {GIVE_BACK_LOOP.map((stage, index) => (
              <li key={stage.title} className="flex items-center gap-3">
                <span className="flex items-center gap-2.5 rounded-full bg-white/10 py-2 pr-4 pl-2 text-sm font-semibold">
                  <span className="u-nums flex h-7 w-7 items-center justify-center rounded-full bg-forge text-ink">{index + 1}</span>
                  {stage.title}
                </span>
                {index < GIVE_BACK_LOOP.length - 1 && (
                  <ArrowRight aria-hidden="true" className="hidden h-4 w-4 text-forge lg:block" />
                )}
              </li>
            ))}
          </ol>
          <ButtonLink href="/about" variant="light" arrow className="relative mt-10">
            Meet the people who run it
          </ButtonLink>
        </article>
      </Container>
    </Section>
  );
}
