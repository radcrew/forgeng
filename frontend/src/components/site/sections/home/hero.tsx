import { BadgeCheck, Check, Wallet } from "lucide-react";

import { Accent, Badge, ButtonLink, Container, Highlight, PhotoFrame } from "@components/site/ui";
import { APPLY_LINK, PHOTOS, SUPPORT_LINK } from "@constants/site";

const PROMISES = ["No fees", "Monthly stipend", "No experience needed", "Real projects"];

/**
 * The first screen. It must say in a few seconds that this is free, that we
 * pay students, and that supporters can help.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
      <span aria-hidden="true" className="s-hero-glow absolute inset-0" />

      <Container className="relative">
        <div className="u-rise mx-auto max-w-5xl text-center">
          <Badge live>Applications open for the next cohort</Badge>

          <h1 className="u-display mt-8 text-[2.75rem] leading-[1] text-ink sm:text-7xl lg:text-[6.25rem]">
            Engineers aren&apos;t taught.
            <br />
            They&apos;re <Accent>forged.</Accent>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            We <Highlight>pay talented graduates</Highlight> to become real software engineers. You
            learn on real projects with working engineers, and you never pay a fee.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href={SUPPORT_LINK.href} variant="outline" size="lg">
              Support a student
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex items-center gap-2 text-sm font-medium text-graphite">
                <Check aria-hidden="true" className="h-4 w-4 text-forge-deep" strokeWidth={3} />
                {promise}
              </li>
            ))}
          </ul>
        </div>

        {/* A real scene with two small cards on top that show the promise at
            work: a stipend paid and a task approved. */}
        <div className="u-rise relative mx-auto mt-16 max-w-6xl" style={{ animationDelay: "150ms" }}>
          <PhotoFrame
            photo={PHOTOS.pairCoding}
            aspect="aspect-[4/3] sm:aspect-[16/8]"
            sizes="(min-width: 1152px) 1152px, 100vw"
            preload
            className="shadow-[0_40px_80px_-40px_rgba(11,12,14,0.5)]"
          />

          <div className="absolute top-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-lg backdrop-blur sm:top-auto sm:bottom-8 sm:-left-6 lg:-left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-glow text-forge-deep">
              <Wallet aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="text-left">
              <span className="block text-sm font-semibold text-ink">Stipend paid</span>
              <span className="block text-xs text-steel">Every month you keep pace</span>
            </span>
          </div>

          <div className="absolute right-5 bottom-5 hidden items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-lg backdrop-blur sm:top-8 sm:bottom-auto sm:-right-6 sm:flex lg:-right-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tint-mint text-quench-deep">
              <BadgeCheck aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="text-left">
              <span className="block text-sm font-semibold text-ink">Task approved</span>
              <span className="block text-xs text-steel">Reviewed by a senior engineer</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
