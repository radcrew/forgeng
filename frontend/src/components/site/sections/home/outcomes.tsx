import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Forged } from "@components/site/forge";
import { Accent, ButtonLink, Container, Glow, Section, SectionHeading, ToptalBadge } from "@components/site/ui";
import { CREDENTIALS, GIVE_BACK_LOOP, OUTCOMES, type Achievement } from "@constants/site";

// The career ladder beside the senior engineers number. Each rung is taller,
// and the top one is lit in the forge color.
const LADDER = [
  { label: "Junior", height: "h-8 sm:h-10", tone: "bg-sand text-graphite" },
  { label: "Mid", height: "h-14 sm:h-[4.5rem]", tone: "bg-panel-amber/70 text-ink" },
  { label: "Senior", height: "h-20 sm:h-28", tone: "bg-forge text-paper" },
];

// Real badges fanned out beside the certifications number.
const FAN = [CREDENTIALS[0], CREDENTIALS[4], CREDENTIALS[2]];

/** A ring that fills to the hired share, drawn in SVG. */
function HiredRing({ percent }: { percent: number }) {
  const radius = 42;
  const length = 2 * Math.PI * radius;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-24 w-24 -rotate-90 sm:h-32 sm:w-32">
      <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--color-line)" strokeWidth="11" />
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="#16a34a"
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={`${(length * percent) / 100} ${length}`}
      />
    </svg>
  );
}

/** The picture beside each number. It repeats the number, so it is hidden from screen readers. */
function StatVisual({ visual }: { visual: Achievement["visual"] }) {
  switch (visual) {
    case "toptal":
      return <ToptalBadge variant="light" className="shrink-0 rotate-6 text-[10px] sm:text-[13px]" />;
    case "seniors":
      return (
        <div aria-hidden="true" className="flex shrink-0 items-end gap-1.5 sm:gap-2">
          {LADDER.map((rung) => (
            <span
              key={rung.label}
              className={`flex w-14 items-end justify-center rounded-xl pb-2 text-[11px] font-semibold sm:w-[4.5rem] sm:text-xs ${rung.height} ${rung.tone}`}
            >
              {rung.label}
            </span>
          ))}
        </div>
      );
    case "certifications":
      return (
        <div aria-hidden="true" className="relative flex h-24 w-48 shrink-0 items-center justify-center sm:h-32 sm:w-52">
          {FAN.map((credential, index) => (
            <Image
              key={credential.image}
              src={credential.image}
              alt=""
              width={160}
              height={160}
              className={`absolute h-20 w-20 object-contain drop-shadow-[0_10px_14px_rgba(11,12,14,0.2)] sm:h-28 sm:w-28 ${["-translate-x-[62%] -rotate-12", "z-10 scale-110", "translate-x-[62%] rotate-12"][index]}`}
            />
          ))}
        </div>
      );
    case "hired":
      return <HiredRing percent={78} />;
  }
}

/**
 * The high point of the page: what students become. It stays on the cream
 * page and carries on from the colored step panels above: the numbers, each
 * with a badge or picture, the certifications graduates go after, and the
 * circle of giving back that keeps the forge running.
 */
export function Outcomes() {
  return (
    <Section id="after-the-forge">
      <Glow color="amber" className="top-40 -left-40 h-[36rem] w-[36rem]" />
      <Glow color="sky" className="top-[45%] -right-48 h-[34rem] w-[34rem]" />
      {/* A hallmark: the seal of a job well forged. */}
      <Forged kind="seal" size={12} reverse className="top-10 right-[5%] md:hidden xl:block" />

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

        <dl className="mt-14 grid gap-4 sm:gap-5 lg:grid-cols-2">
          {OUTCOMES.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse items-start gap-6 overflow-hidden rounded-[2rem] bg-white/80 p-6 sm:flex-row sm:items-center sm:justify-between shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-8 lg:p-10"
            >
              {/* The label comes first for screen readers and is shown under the number. */}
              <div className="flex flex-col-reverse">
                <dt className="mt-3 max-w-[15rem] text-base leading-snug text-graphite sm:text-lg">{item.label}</dt>
                <dd className="u-display u-nums text-6xl leading-none text-ink sm:text-7xl xl:text-8xl">{item.value}</dd>
              </div>
              <StatVisual visual={item.visual} />
            </div>
          ))}
        </dl>

        {/* Official badge artwork for certifications graduates go after. */}
        <article className="relative mt-6 rounded-[2rem] bg-white/80 p-6 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-10 lg:p-14">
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
          {/* A forged key, for the certifications that open doors. */}
          <Forged kind="key" size={12} className="right-[6%] -bottom-8 md:hidden lg:block" />
        </article>

        {/* The circle of giving back, in one contained dark panel. */}
        <article className="s-on-dark relative mt-6 overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-paper sm:px-12 sm:py-20">
          {/* Linked rings: each graduate holds the next one up. */}
          <Forged kind="chain" size={12} className="top-8 left-[4%] md:hidden xl:block" />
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
