import Image from "next/image";

import { Container, SampleNote } from "@components/site/ui";
import { ACHIEVEMENTS, PHOTOS } from "@constants/site";

/** What the forge has done so far, as big numbers over a real scene. */
export function Achievements() {
  return (
    <section aria-labelledby="achievements-title" className="relative isolate overflow-hidden bg-ink py-20 text-paper sm:py-24">
      <Image
        src={PHOTOS.chalkboardPlanning.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-35"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />

      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="achievements-title" className="u-display text-3xl text-paper sm:text-4xl">
            The forge so far
          </h2>
          <SampleNote className="bg-white/10 text-white/80">Sample numbers</SampleNote>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item) => (
            // The label comes first for screen readers ("graduates forged: 64")
            // and is shown under the number.
            <div key={item.label} className="flex flex-col-reverse border-l border-white/20 pl-5 sm:pl-6">
              <dt className="mt-3 max-w-[14rem] text-sm leading-snug text-white/70 sm:text-base">
                {item.label}
              </dt>
              <dd className="u-display u-nums text-5xl text-paper sm:text-6xl lg:text-7xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
