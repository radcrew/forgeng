import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Accent, ButtonLink, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { findRole, PROGRAM_LEVELS, type Role } from "@constants/site";
import { cn } from "@utils";

/**
 * What the student builds in this role at each of the four levels, in the
 * temper colors, and the roles close to this one.
 */
export function RolePath({ role }: { role: Role }) {
  const related = role.related.flatMap((slug) => findRole(slug) ?? []);

  return (
    <Section className="isolate">
      <Drift shape="ring" size={9} depth="far" delay={2} className="top-20 right-[6%]" />

      <Container>
        <SectionHeading
          eyebrow="Your path"
          title={
            <>
              Four levels to your <Accent>first job.</Accent>
            </>
          }
          intro="Each level gives you bigger work in this role, reviewed by working engineers."
        />

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAM_LEVELS.map((level, index) => (
            <li
              key={level.temper}
              className={cn(
                "flex flex-col rounded-3xl p-6",
                // Pale straw needs dark text. The darker tempers take white.
                index === 0 ? "text-ink" : "text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.3)]",
              )}
              style={{ background: `linear-gradient(150deg, ${level.colors[0]}, ${level.colors[1]} 45%, ${level.colors[2]})` }}
            >
              <p className="s-eyebrow">
                Level {index + 1} · {level.title}
              </p>
              <p className="u-title mt-10 text-xl leading-snug">{role.levels[index]}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-3xl">
            <h2 className="u-title text-2xl text-ink">Roles close to this one</h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {related.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/learn/roles/${other.slug}`}
                    className="group flex h-full items-center justify-between gap-3 rounded-2xl bg-white/80 px-5 py-4 font-semibold text-ink ring-1 ring-white transition-transform hover:-translate-y-0.5"
                  >
                    {other.name}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/program" variant="outline" arrow className="self-start bg-white/70 lg:self-auto">
            See how the levels work
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
