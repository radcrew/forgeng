import { Accent, Badge, ButtonLink, Container, Glow } from "@components/site/ui";
import { RADCREW_URL } from "@constants/site";

/**
 * The opening of the About page: one centered sentence on the cream page,
 * with soft mint and amber light and large shapes at the edges, like the
 * home page.
 */
export function AboutHero() {
  return (
    <section className="relative isolate pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
      <Glow color="teal" className="-top-32 left-1/2 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2" />
      <Glow color="amber" className="top-40 -right-40 h-[28rem] w-[28rem]" />

      <Container>
        <div className="u-rise mx-auto max-w-4xl text-center">
          <Badge>We are Forgeng</Badge>
          <h1 className="u-display mt-8 text-[2.9rem] leading-[0.98] text-balance text-ink sm:text-7xl lg:text-[5.75rem]">
            Forging the future, one <Accent>engineer</Accent> at a time.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            Forgeng gives graduates with potential a fully funded path into engineering, on real
            work, from anywhere.
          </p>
          <ButtonLink href={RADCREW_URL} size="lg" arrow className="mt-9">
            Meet the RadCrew team
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
