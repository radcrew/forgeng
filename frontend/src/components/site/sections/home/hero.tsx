import { HandCoins, Laptop, Rocket, Wallet } from "lucide-react";

import { ForgeStage } from "@components/site/forge";
import { Accent, Badge, ButtonLink, Container, Drift, Glow, LogoStrip, MeshGradient } from "@components/site/ui";
import { APPLY_LINK, RADCREW_URL, STACK, SUPPORT_LINK } from "@constants/site";

const PROMISES = [
  { icon: Wallet, label: "No tuition, ever" },
  { icon: HandCoins, label: "A monthly stipend" },
  { icon: Laptop, label: "Fully remote" },
  { icon: Rocket, label: "No experience needed" },
];

/**
 * The first screen, on the same cream ground as the rest of the page: the
 * promise in the center, then the forge, where the scroll strikes a raw bar
 * into the Forgeng mark, then the program's promises and the tools students use.
 */
export function Hero() {
  return (
    <section className="relative isolate pt-12 sm:pt-16 lg:pt-20">
      {/* The flowing forge colors reach up behind the header and fade into the page. */}
      <Glow color="amber" className="-top-32 left-1/2 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2" />
      <MeshGradient className="inset-x-0 -top-28 h-[50rem] w-full mask-b-from-75% sm:-top-32 lg:h-[49rem]" />
      <Glow color="rose" className="top-[48rem] -right-40 h-[30rem] w-[30rem]" />
      <Drift shape="ring" size={8} depth="far" className="top-28 left-[6%]" />
      <Drift shape="rivet" size={2.5} delay={4} className="top-64 right-[9%]" />

      <Container>
        <div className="u-rise mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap justify-center gap-2">
            <Badge live>Applications open</Badge>
            <a href={RADCREW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full">
              <Badge className="transition-colors hover:bg-white">Run by the RadCrew team</Badge>
            </a>
          </div>

          <h1 className="u-display mt-8 s-h1 text-ink lg:text-[6.25rem]">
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

      {/* The forge keeps space on top for the header while it is pinned. This
          adds the rest, so the gap above it matches the gap between sections. */}
      <div className="sm:pt-4 lg:pt-16">
        <ForgeStage />
      </div>

      <Container>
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
