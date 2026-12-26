import { Check } from "lucide-react";

import { Accent, Badge, ButtonLink, Container } from "@components/site/ui";
import { APPLY_LINK, RADCREW_URL, SUPPORT_LINK } from "@constants/site";

const PROMISES = ["No tuition", "Monthly stipend", "Fully remote", "No experience required"];

/**
 * The first screen. In a few seconds it says that the program is fully
 * funded and remote, and who runs it.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-24 sm:pt-20 lg:pt-24 lg:pb-32">
      <span aria-hidden="true" className="s-hero-glow absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" />
      {/* Two soft shapes at the edges: a glowing block on the left and a warm
          sphere on the right. They are decoration only. */}
      <span aria-hidden="true" className="s-shape-block absolute top-44 -left-14 hidden h-44 w-44 lg:block" />
      <span aria-hidden="true" className="s-shape-sphere absolute top-20 -right-12 hidden h-44 w-44 lg:block" />

      <Container className="relative">
        <div className="u-rise mx-auto max-w-5xl text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <Badge live>Applications open</Badge>
            <a href={RADCREW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full">
              <Badge className="transition-colors hover:border-ink">Run by the RadCrew team</Badge>
            </a>
          </div>

          <h1 className="u-display mt-8 text-[2.75rem] leading-[0.98] text-ink sm:text-7xl lg:text-[6.5rem]">
            Engineers aren&apos;t taught.
            <br />
            They&apos;re <Accent>forged.</Accent>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            A fully funded, remote apprenticeship for graduates with potential. Train on real work
            with experienced engineers, from your first task to your first job.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href={SUPPORT_LINK.href} variant="outline" size="lg">
              Support a student
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex items-center gap-2 text-sm font-medium text-graphite">
                <Check aria-hidden="true" className="h-4 w-4 text-forge-deep" strokeWidth={3} />
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
