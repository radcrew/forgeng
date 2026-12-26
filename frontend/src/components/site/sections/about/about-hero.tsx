import { Accent, Badge, ButtonLink, Container } from "@components/site/ui";
import { APPLY_LINK } from "@constants/site";

/** The opening of the About page: one centered sentence on a soft mint ground. */
export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-tint-mint via-tint-mint to-cream pt-14 pb-20 sm:pt-20 lg:pt-24 lg:pb-28">
      <span aria-hidden="true" className="s-shape-block absolute top-52 -left-16 hidden h-44 w-44 lg:block" />
      <span aria-hidden="true" className="s-shape-sphere absolute top-16 -right-14 hidden h-48 w-48 lg:block" />

      <Container className="relative">
        <div className="u-rise mx-auto max-w-4xl text-center">
          <Badge>We are Forgeng</Badge>
          <h1 className="u-display mt-8 text-[2.75rem] leading-[0.98] text-ink sm:text-7xl lg:text-[5.75rem]">
            Forging the future, one <Accent>engineer</Accent> at a time.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            Forgeng gives graduates with potential a fully funded path into engineering, on real
            work, from anywhere.
          </p>
          <ButtonLink href={APPLY_LINK.href} size="lg" arrow className="mt-10">
            Apply as a student
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
