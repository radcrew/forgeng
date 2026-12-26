import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Accent, Container, Drift, Section, SectionHeading } from "@components/site/ui";
import { findRole } from "@constants/site";

// A simple way in: start from what you enjoy, not from a job title.
const HINTS = [
  { like: "You like seeing your work on screen right away.", roles: ["frontend-engineer", "mobile-developer", "ui-ux-designer"] },
  { like: "You like logic, data, and how things work inside.", roles: ["backend-engineer", "java-developer", "data-engineer"] },
  { like: "You like making things smarter, faster, and safer.", roles: ["ai-engineer", "devops-engineer", "qa-automation-engineer"] },
  { like: "You like ideas, people, and the whole picture.", roles: ["fullstack-engineer", "product-designer", "graphic-designer"] },
];

/** Helps an unsure visitor pick a role, starting from what they enjoy. */
export function RolesChooser() {
  return (
    <Section className="isolate">
      <Drift shape="disc" size={6} depth="far" delay={3} className="top-20 right-[8%]" />

      <Container>
        <SectionHeading
          eyebrow="Not sure yet?"
          title={
            <>
              Start from what you <Accent>enjoy.</Accent>
            </>
          }
          intro="Most people do not know their role on day one. That is fine. In the first level, you try several roles, and your mentor helps you choose one."
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HINTS.map((hint) => (
            <li key={hint.like} className="flex flex-col rounded-[1.75rem] bg-white/80 p-6 ring-1 ring-white">
              <p className="u-title text-xl leading-snug text-ink">{hint.like}</p>
              <ul className="mt-6 grid gap-1">
                {hint.roles.flatMap((slug) => findRole(slug) ?? []).map((role) => (
                  <li key={role.slug}>
                    <Link
                      href={`/learn/roles/${role.slug}`}
                      className="-mx-3 flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-forge-deep transition-colors hover:bg-sand"
                    >
                      {role.name}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
