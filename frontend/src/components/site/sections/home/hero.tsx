import Image from "next/image";
import { Check } from "lucide-react";

import { Accent, Badge, ButtonLink, Container } from "@components/site/ui";
import { APPLY_LINK, PHOTOS, RADCREW_URL, SUPPORT_LINK } from "@constants/site";

const PROMISES = ["No tuition", "Monthly stipend", "Fully remote", "No experience required"];

/**
 * The first screen: a roped team climbing a snow slope, behind the promise.
 * It says in a few seconds that the program is fully funded and remote, and
 * that nobody climbs alone. The photo runs under the floating header.
 */
export function Hero() {
  return (
    <section className="s-on-dark relative isolate -mt-20 flex min-h-[100svh] flex-col overflow-hidden pt-36 pb-16 text-paper sm:pt-44 lg:pb-20">
      <Image
        src={PHOTOS.climbTeam.src}
        alt={PHOTOS.climbTeam.alt}
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[62%_center]"
      />
      {/* Shade under the text at the top, and a fade into the page at the bottom. */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/10 to-transparent" />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-cream to-transparent" />

      <Container size="wide" className="flex flex-1 flex-col">
        <div className="u-rise max-w-4xl">
          <div className="flex flex-wrap gap-3">
            <Badge live tone="ink" className="bg-ink/30 backdrop-blur-md">
              Applications open
            </Badge>
            <a href={RADCREW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full">
              <Badge tone="ink" className="bg-ink/30 backdrop-blur-md transition-colors hover:bg-ink/50">
                Run by the RadCrew team
              </Badge>
            </a>
          </div>

          <h1 className="u-display mt-8 text-[2.75rem] leading-[0.98] sm:text-7xl lg:text-[6.5rem]">
            Engineers aren&apos;t taught.
            <br />
            They&apos;re <Accent>forged.</Accent>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            A fully funded, remote apprenticeship for graduates with potential. Train on real work
            with experienced engineers, from your first task to your first job.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={APPLY_LINK.href} variant="forge" size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href={SUPPORT_LINK.href} variant="outline-light" size="lg" className="bg-ink/45 backdrop-blur-md hover:bg-ink/60">
              Support a student
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex items-center gap-2 rounded-full bg-ink/45 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur-md">
                <Check aria-hidden="true" className="h-4 w-4 text-forge" strokeWidth={3} />
                {promise}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-auto max-w-sm self-end rounded-2xl bg-white/75 p-5 pt-4 text-sm leading-relaxed text-graphite shadow-[0_20px_40px_-24px_rgba(11,12,14,0.5)] backdrop-blur-md max-lg:mt-16 max-sm:self-stretch">
          <span className="u-title block text-base text-ink">Nobody reaches the summit alone.</span>
          Mentors, supporters, and your cohort climb with you, roped together, all the way up.
        </p>
      </Container>
    </section>
  );
}
