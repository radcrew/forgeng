import { Check } from "lucide-react";

import { Accent, Badge, BrowserFrame, ButtonLink, Container, Highlight } from "@components/site/ui";
import { APPLY_LINK, PROJECTS, RADCREW_URL, SUPPORT_LINK } from "@constants/site";

const PROMISES = ["No tuition", "Monthly stipend", "Fully remote", "No experience required"];

/**
 * The first screen. In a few seconds it says that the program is fully
 * funded and remote, who runs it, and what kind of work students do.
 */
export function Hero() {
  const [main, second] = PROJECTS;

  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
      <span aria-hidden="true" className="s-hero-glow absolute inset-0" />

      <Container className="relative">
        <div className="u-rise mx-auto max-w-5xl text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <Badge live>Applications open</Badge>
            <a href={RADCREW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full">
              <Badge className="transition-colors hover:border-ink">Run by the RadCrew team</Badge>
            </a>
          </div>

          <h1 className="u-display mt-8 text-[2.75rem] leading-[1] text-ink sm:text-7xl lg:text-[6.25rem]">
            Engineers aren&apos;t taught.
            <br />
            They&apos;re <Accent>forged.</Accent>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            A <Highlight>fully funded</Highlight>, remote apprenticeship for graduates with potential.
            Train on real products with the RadCrew engineering team, from your first task to your
            first job.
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

        {/* Real products by the team, not stock photos: they show the level
            of work students train for, and that the work happens online. */}
        <div className="u-rise relative mx-auto mt-16 max-w-6xl pb-0 sm:pb-24 lg:pb-32" style={{ animationDelay: "150ms" }}>
          <BrowserFrame
            image={main.image}
            domain={main.domain}
            sizes="(min-width: 1152px) 900px, (min-width: 640px) 80vw, 100vw"
            preload
            className="sm:w-[78%]"
          />
          <BrowserFrame
            image={second.image}
            domain={second.domain}
            sizes="(min-width: 1152px) 560px, 50vw"
            className="absolute right-0 bottom-0 hidden w-[52%] sm:block"
          />
        </div>
        <p className="mt-6 text-center text-sm text-steel">
          Real products built by the RadCrew team.{" "}
          <a href="#projects" className="font-semibold text-ink underline-offset-4 hover:underline">
            See the projects
          </a>
        </p>
      </Container>
    </section>
  );
}
