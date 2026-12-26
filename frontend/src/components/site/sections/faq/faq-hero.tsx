import { Forged } from "@components/site/forge";
import { Accent, Badge, Container, Drift, Glow } from "@components/site/ui";

/**
 * The opening of the FAQ page. The forged tongs are this page's one special
 * object: the tool a smith uses to handle the hot ones.
 */
export function FaqHero() {
  return (
    <section className="relative isolate pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-12">
      <Glow color="rose" className="-top-32 left-1/4 h-[34rem] w-[min(56rem,100%)]" />
      <Glow color="teal" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="disc" size={7} depth="far" delay={4} className="top-[19rem] right-[34%]" />
      <Drift shape="rivet" size={2.5} delay={1} className="top-20 right-[42%]" />
      <Forged kind="tongs" size={18} className="top-24 right-[6%] md:hidden lg:block" />

      <Container>
        <div className="u-rise max-w-3xl">
          <Badge>FAQ</Badge>
          <h1 className="u-display mt-8 text-[2.9rem] leading-[0.98] text-balance text-ink sm:text-7xl lg:text-[5.5rem]">
            Questions, <Accent>answered.</Accent>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            Answers for students and for supporters. If your question is not here, write to us.
          </p>
        </div>
      </Container>
    </section>
  );
}
