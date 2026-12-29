import { Check, X } from "lucide-react";

import { Accent, Container, Drift, Glow, Section, SectionHeading } from "@components/site/ui";
import { PATH_ROWS, PATHS } from "@constants/site";
import { cn } from "@utils";

// The Forgeng column of the table, lifted out in amber like a chosen plan.
const FORGE_COLUMN = 1;

/** One mark in the table: a check for yes, a cross for no. */
function Mark({ yes, path }: { yes: boolean; path: string }) {
  return yes ? (
    <span
      role="img"
      aria-label={`${path}: yes`}
      className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-leaf"
    >
      <Check aria-hidden="true" className="h-3.5 w-3.5 text-white" strokeWidth={3.5} />
    </span>
  ) : (
    <span
      role="img"
      aria-label={`${path}: no`}
      className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#e5484d]/12"
    >
      <X aria-hidden="true" className="h-3.5 w-3.5 text-[#d93036]" strokeWidth={3.5} />
    </span>
  );
}

/**
 * The problem: talent is everywhere, but most people climb alone. A table
 * compares the three ways to become an engineer, with Forgeng lifted out in
 * amber.
 */
export function Compare() {
  return (
    <Section id="the-problem" className="isolate">
      <Glow color="teal" className="top-[40%] -left-48 h-[32rem] w-[32rem]" />
      <Drift shape="ring" size={9} className="top-14 right-[7%]" />
      <Drift shape="rivet" size={2.5} depth="far" delay={6} className="top-[22rem] left-[6%]" />

      <Container>
        <SectionHeading
          align="center"
          eyebrow="The problem"
          title={
            <>
              Talent is everywhere. <Accent>Chances are not.</Accent>
            </>
          }
          intro="Most people with real potential climb alone, and the mountain wins. Here is how the three ways to become an engineer compare."
        />

        <div className="mx-auto mt-14 max-w-5xl sm:mt-16">
          <h3 className="u-title text-center text-2xl text-ink sm:text-3xl">Three ways up the mountain</h3>
          <table className="mt-8 w-full table-fixed border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">Learning alone, Forgeng, and a paid bootcamp, compared</caption>
            <colgroup>
              {/* A narrower label column on phones leaves each path column
                  room for its longest word, such as "bootcamp". */}
              <col className="w-[34%] sm:w-[40%]" />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <td />
                {PATHS.map((path, index) => (
                  <th
                    key={path}
                    scope="col"
                    className={cn(
                      "px-1 pt-5 pb-4 text-center align-bottom text-xs leading-tight font-semibold break-words text-ink sm:px-3 sm:text-base",
                      index === FORGE_COLUMN && "u-title rounded-t-3xl bg-panel-amber text-sm sm:text-lg",
                    )}
                  >
                    {path}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PATH_ROWS.map((row, rowIndex) => {
                const last = rowIndex === PATH_ROWS.length - 1;
                return (
                  <tr key={row.label}>
                    <th scope="row" className="border-t border-line py-4 pr-3 font-medium text-graphite">
                      {row.label}
                    </th>
                    {row.has.map((yes, index) => (
                      <td
                        key={PATHS[index]}
                        className={cn(
                          "border-t border-line px-1 py-4",
                          index === FORGE_COLUMN && "border-ink/10 bg-panel-amber",
                          index === FORGE_COLUMN && last && "rounded-b-3xl pb-6",
                        )}
                      >
                        <Mark yes={yes} path={PATHS[index]} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}
