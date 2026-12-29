import { Forged } from "@components/site/forge";
import { Accent, Badge, Container, Drift, Glow } from "@components/site/ui";

/**
 * The opening of the Guides page. The forged key is this page's one special
 * object: the guides show the way in.
 */
export function GuidesHero() {
  return (
    <section className="relative isolate pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-12">
      <Glow color="sky" className="-top-32 left-1/4 h-[34rem] w-[min(56rem,100%)]" />
      <Glow color="amber" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="ring" size={7} depth="far" delay={2} className="top-[20rem] right-[32%]" />
      <Drift shape="rivet" size={2.5} delay={7} className="top-24 right-[40%]" />
      <Forged kind="key" size={15} className="top-28 right-[8%] md:hidden lg:block" />

      <Container>
        <div className="u-rise max-w-3xl">
          <Badge>Guides</Badge>
          <h1 className="u-display mt-8 text-[2.9rem] leading-[0.98] text-balance text-ink sm:text-7xl lg:text-[5.5rem]">
            Start here, <Accent>step by step.</Accent>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            Plain guides for everyone: how to apply, how to prepare, and how we choose students.
            Each one is a short plan you can follow today.
          </p>
        </div>
      </Container>
    </section>
  );
}
