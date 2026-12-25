import { ArrowUpRight } from "lucide-react";

import { Accent, BrowserFrame, Container, Section, SectionHeading } from "@components/site/ui";
import { PROJECTS } from "@constants/site";

/** Proof of the level students train for: live products by the team. */
export function Projects() {
  return (
    <Section tone="sand" id="projects">
      <Container>
        <SectionHeading
          eyebrow="Built by our team"
          title={
            <>
              Real products. <Accent>Real standards.</Accent>
            </>
          }
          intro="These are live products by RadCrew engineers. Students learn the same way of working: real requirements, code review, and shipping to production."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <li key={project.name}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-3xl bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(11,12,14,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-4"
              >
                <BrowserFrame
                  image={project.image}
                  domain={project.domain}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="shadow-none"
                />
                <div className="flex flex-1 items-start justify-between gap-6 px-3 pt-6 pb-3">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-forge-deep uppercase">
                      {project.kind}
                    </p>
                    <h3 className="u-title mt-2 text-2xl text-ink">{project.name}</h3>
                    <p className="mt-2 leading-relaxed text-graphite">{project.description}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                    <span className="sr-only">Opens in a new tab</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
