import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, HandCoins, MessagesSquare, Repeat } from "lucide-react";

import {
  Accent,
  ButtonLink,
  Container,
  Glow,
  LogoStrip,
  SampleNote,
  Section,
  SectionHeading,
  Shape,
} from "@components/site/ui";
import { HELP_WAYS, OPEN_COHORT, PHOTOS, SUPPORT_LINK, SUPPORTERS } from "@constants/site";

// One icon per way to help, in the order of HELP_WAYS.
const ICONS = [HandCoins, Repeat, MessagesSquare, BriefcaseBusiness];

/** The open cohort as a row of seats, filled for each one already funded. */
function CohortSeats() {
  const { name, seats, funded } = OPEN_COHORT;
  const percent = Math.round((funded / seats) * 100);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_-40px_rgba(11,12,14,0.45)] ring-1 ring-line sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="u-title text-xl text-ink">{name} is filling up</p>
        <p className="u-nums text-sm font-semibold text-forge-deep">
          {funded} of {seats} seats funded
        </p>
      </div>
      <div
        role="img"
        aria-label={`${funded} of ${seats} seats funded`}
        className="mt-6 grid grid-cols-10 gap-1.5 sm:gap-2"
      >
        {Array.from({ length: seats }, (_, index) => (
          <span
            key={index}
            className={
              index < funded
                ? "aspect-square rounded-lg bg-forge"
                : "aspect-square rounded-lg border-2 border-dashed border-line"
            }
          />
        ))}
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-sand">
        <span className="block h-full rounded-full bg-forge" style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <ButtonLink href={SUPPORT_LINK.href} arrow>
          Sponsor a seat
        </ButtonLink>
        <SampleNote>Sample numbers</SampleNote>
      </div>
    </div>
  );
}

/**
 * For visitors who are not students. A climber pulled up by the hand says
 * the idea without words. Next to it, the open cohort shows what is still
 * needed, and four ways to help say what each one does.
 */
export function Help() {
  return (
    <Section id="help">
      <Glow color="rose" className="top-1/3 -right-40 h-[32rem] w-[32rem]" />
      <Shape kind="stairs" color="teal" size={20} reverse className="bottom-10 -left-20" />

      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 xl:gap-20">
          <figure className="relative min-h-[26rem] overflow-hidden rounded-[2rem] bg-ink lg:min-h-full">
            <Image
              src={PHOTOS.helpingHand.src}
              alt={PHOTOS.helpingHand.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_55%]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
              <p className="u-display text-3xl leading-tight text-paper sm:text-4xl">
                Somebody pulled you up. Now pull the next one.
              </p>
            </figcaption>
          </figure>

          <div>
            <SectionHeading
              eyebrow="For supporters"
              title={
                <>
                  Pull the next <Accent>engineer</Accent> up.
                </>
              }
              intro="Students never pay tuition. Supporters make that possible, and every seat you fund is one more graduate who does not have to climb alone."
            />

            <div className="mt-10">
              <CohortSeats />
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {HELP_WAYS.map((way, index) => {
                const Icon = ICONS[index];
                return (
                  <li key={way.title}>
                    <Link
                      href={SUPPORT_LINK.href}
                      className="group flex h-full flex-col rounded-3xl bg-sand p-6 transition-colors hover:bg-glow"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-paper">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="u-title text-lg text-ink">{way.title}</span>
                      </span>
                      <span className="mt-3 flex-1 leading-relaxed text-graphite">{way.text}</span>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                        {way.action}
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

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
