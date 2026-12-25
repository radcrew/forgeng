import { ArrowRight } from "lucide-react";

import {
  Accent,
  ButtonLink,
  CardScroller,
  Container,
  PhotoFrame,
  SampleNote,
  Section,
  SectionHeading,
} from "@components/site/ui";
import { TOP_STUDENTS } from "@constants/site";

/** Faces and results: who came in, and what they do now. */
export function TopStudents() {
  return (
    <Section tone="sand">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionHeading
              eyebrow="Top students"
              title={
                <>
                  They started with nothing but <Accent>drive.</Accent>
                </>
              }
            />
            <SampleNote className="mt-6">Sample students</SampleNote>
          </div>
          <ButtonLink href="/stories" variant="outline" arrow className="self-start lg:self-auto">
            Read all stories
          </ButtonLink>
        </div>

        <CardScroller label="Top students" className="mt-12">
          {TOP_STUDENTS.map((student) => (
            <article key={student.name} className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">
              <PhotoFrame
                photo={student.photo}
                aspect="aspect-[4/5]"
                focus="top"
                sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 80vw"
                className="rounded-none"
                caption={<p className="u-title text-xl">{student.name}</p>}
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-steel">{student.before}</span>
                  <ArrowRight aria-label="now" className="h-4 w-4 text-forge-deep" />
                  <span className="font-semibold text-ink">{student.now}</span>
                </p>
                <p className="s-accent mt-4 text-xl leading-snug text-ink">&ldquo;{student.quote}&rdquo;</p>
              </div>
            </article>
          ))}
        </CardScroller>
      </Container>
    </Section>
  );
}
