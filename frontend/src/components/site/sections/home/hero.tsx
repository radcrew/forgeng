import Image from "next/image";
import { HandCoins, Laptop, Rocket, Wallet } from "lucide-react";

import { ForgeStage } from "@components/site/forge";
import { Accent, Badge, ButtonLink, Container, Glow, LogoStrip } from "@components/site/ui";
import { APPLY_LINK, PHOTOS, RADCREW_URL, STACK, SUPPORT_LINK } from "@constants/site";

const PROMISES = [
  { icon: Wallet, label: "No tuition, ever" },
  { icon: HandCoins, label: "A monthly stipend" },
  { icon: Laptop, label: "Fully remote" },
  { icon: Rocket, label: "No experience needed" },
];

/**
 * The first screen, on the same cream ground as the rest of the page: the
 * promise in the center, then the forge, where the scroll strikes a raw bar
 * into the Forgeng mark. After it, a roped team climbs a mountain in a large
 * framed photo, because nobody climbs alone here.
 */
export function Hero() {
  return (
    <section className="relative isolate pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
      <Glow color="amber" className="-top-32 left-1/2 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2" />
      <Glow color="rose" className="top-[48rem] -right-40 h-[30rem] w-[30rem]" />

      <Container>
        <div className="u-rise mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap justify-center gap-2">
            <Badge live>Applications open</Badge>
            <a href={RADCREW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full">
              <Badge className="transition-colors hover:bg-white">Run by the RadCrew team</Badge>
            </a>
          </div>

          <h1 className="u-display mt-8 text-[2.9rem] leading-[0.98] text-balance text-ink sm:text-7xl lg:text-[6.25rem]">
            Engineers aren&apos;t taught. They&apos;re <Accent>forged.</Accent>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            A fully funded, remote apprenticeship for graduates with potential. Train on real work
            with experienced engineers, from your first task to your first job.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href={SUPPORT_LINK.href} variant="outline" size="lg" className="bg-white/70">
              Support a student
            </ButtonLink>
          </div>
        </div>
      </Container>

      <ForgeStage />

      <Container>
        <figure className="relative mt-10 rounded-[2.25rem] bg-white/70 p-2 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:mt-16 sm:p-3">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-sand sm:aspect-[16/9] lg:aspect-[2.15/1]">
            <Image
              src={PHOTOS.climbTeam.src}
              alt={PHOTOS.climbTeam.alt}
              fill
              preload
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="object-cover object-[45%_center]"
            />
          </div>
          <figcaption className="mx-1 mt-3 mb-1 rounded-2xl bg-white/85 p-5 text-sm leading-relaxed text-graphite sm:absolute sm:bottom-9 sm:left-9 sm:m-0 sm:max-w-sm sm:shadow-[0_20px_40px_-24px_rgba(11,12,14,0.5)] sm:backdrop-blur-md">
            <span className="u-title block text-lg text-ink">Nobody reaches the summit alone.</span>
            Mentors, supporters, and your cohort climb with you, roped together, all the way up.
          </figcaption>
        </figure>

        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-4 px-2 sm:mt-12 sm:px-0 md:grid-cols-4">
          {PROMISES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm font-semibold text-ink sm:text-base md:justify-center">
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-forge-deep" />
              {label}
            </li>
          ))}
        </ul>
      </Container>

      <LogoStrip label="Students ship real work with the tools real teams use" items={STACK} className="mt-16 sm:mt-20" />
    </section>
  );
}
