import { Forged } from "@components/site/forge";
import { Accent, Badge, Container, Drift, Glow } from "@components/site/ui";

/**
 * The opening of the Learn page. The forged ingot is this page's one special
 * object: raw metal, before it is shaped.
 */
export function LearnHero() {
  return (
    <section className="relative isolate pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-14">
      <Glow color="teal" className="-top-32 left-1/4 h-[34rem] w-[min(56rem,100%)]" />
      <Glow color="rose" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="rivet" size={2.5} delay={5} className="top-20 right-[36%]" />
      <Drift shape="bar" size={10} depth="far" delay={1} className="top-[24rem] right-[30%]" />
      <Forged kind="ingot" size={16} className="top-24 right-[7%] md:hidden lg:block" />

      <Container>
        <div className="u-rise max-w-3xl">
          <Badge>Learn</Badge>
          <h1 className="u-display mt-8 text-[2.9rem] leading-[0.98] text-balance text-ink sm:text-7xl lg:text-[5.5rem]">
            Everything you need to <Accent>get hired.</Accent>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            Pick a role, learn the skills and habits companies expect, and practise finding work.
            Everything is learned on real tasks, with real reviews.
          </p>
        </div>
      </Container>
    </section>
  );
}
