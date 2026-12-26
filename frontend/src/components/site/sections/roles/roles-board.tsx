import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container, panelStyles, Section } from "@components/site/ui";
import { ROLE_FAMILIES, ROLES } from "@constants/site";

import { JobCard } from "./job-card";

/** Every role as a job post, grouped by family. Each post opens the role's page. */
export function RolesBoard() {
  return (
    <Section className="isolate bg-transparent pt-4 sm:pt-6 lg:pt-8">
      <Container size="wide">
        <div className="grid gap-4">
          {ROLE_FAMILIES.map((family) => (
            <section
              key={family.id}
              aria-labelledby={`family-${family.id}`}
              className={`${panelStyles(family.panels[0])} grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14`}
            >
              <div>
                <h2 id={`family-${family.id}`} className="u-display text-3xl leading-tight text-ink sm:text-4xl">
                  {family.name}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/75">{family.text}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 sm:max-xl:[&>li:last-of-type:nth-of-type(odd)]:col-span-2">
                {ROLES.filter((role) => role.family === family.id).map((role) => (
                  <li key={role.slug}>
                    <Link
                      href={`/learn/roles/${role.slug}`}
                      className="group block h-full rounded-[1.75rem] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <JobCard role={role} />
                      <span className="sr-only">See the role</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-graphite">
          Open any post to see the working day, the skills, and the path.
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </p>
      </Container>
    </Section>
  );
}
