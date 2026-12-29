import { Accent, Badge, ButtonLink, Container, Drift, Glow } from "@components/site/ui";
import { APPLY_LINK } from "@constants/site";

type GlowColor = "amber" | "teal" | "rose" | "sky";

interface TrackHeroProps {
  name: string;
  headline: [string, string];
  intro: string;
  glows: [GlowColor, GlowColor];
  /** The page's own visual, shown under the headline. */
  children?: React.ReactNode;
}

/**
 * The opening of a Learn track page: one centered headline, as on the
 * reference design, with the page's own visual below it.
 */
export function TrackHero({ name, headline, intro, glows, children }: TrackHeroProps) {
  return (
    <section className="relative isolate pt-12 pb-12 sm:pt-16 lg:pt-20 lg:pb-16">
      <Glow color={glows[0]} className="-top-32 left-1/2 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2" />
      <Glow color={glows[1]} className="top-60 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="ring" size={9} delay={3} className="top-28 right-[6%]" />
      <Drift shape="bar" size={11} depth="far" delay={5} className="top-[22rem] left-[5%]" />

      <Container>
        <div className="u-rise mx-auto max-w-4xl text-center">
          <Badge>Learn · {name}</Badge>
          <h1 className="u-display mt-8 text-[2.75rem] leading-[1] text-balance text-ink sm:text-7xl lg:text-[5.25rem]">
            {headline[0]} <Accent>{headline[1]}</Accent>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">{intro}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href="/learn" size="lg" variant="outline" className="bg-white/70">
              Everything in Learn
            </ButtonLink>
          </div>
        </div>
        {children && <div className="mt-14 lg:mt-16">{children}</div>}
      </Container>
    </section>
  );
}
