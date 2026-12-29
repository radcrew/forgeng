import { Forged } from "@components/site/forge";
import { Accent, Badge, ButtonLink, Container, Drift, Glow } from "@components/site/ui";
import { APPLY_LINK } from "@constants/site";

/**
 * The opening of the Program page. The forged hammer beside the headline is
 * this page's one special object: the work and reviews that shape a student.
 */
export function ProgramHero() {
  return (
    <section className="relative isolate pt-12 sm:pt-16 lg:pt-20">
      <Glow color="amber" className="-top-32 left-1/4 h-[34rem] w-[min(56rem,100%)]" />
      <Glow color="sky" className="top-40 -right-40 h-[26rem] w-[26rem]" />
      <Drift shape="ring" size={8} depth="far" delay={3} className="top-[22rem] right-[34%]" />
      <Drift shape="rivet" size={2.5} delay={6} className="top-16 right-[38%]" />
      <Forged kind="hammer" size={17} className="top-20 right-[7%] md:hidden xl:block" />

      <Container>
        <div className="u-rise max-w-3xl">
          <Badge>The program</Badge>
          <h1 className="u-display mt-8 s-h1 text-ink">
            From your first task to your <Accent>first job.</Accent>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-graphite sm:text-xl">
            Four levels of real work, each reviewed by working engineers. You learn as a team
            does, from anywhere, with a stipend while you train.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href="#levels" size="lg" variant="outline" className="bg-white/70">
              See the levels
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
