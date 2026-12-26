import Image from "next/image";

import { Container, Drift } from "@components/site/ui";
import { ABOUT_STORIES } from "@constants/site";
import { cn } from "@utils";

// One quiet shape per story, half hidden behind the corner of the frame.
const STORY_DRIFTS = [
  { shape: "bar", className: "-top-10 right-[9%]" },
  { shape: "disc", className: "-bottom-12 left-[7%]" },
] as const;

/**
 * Large framed photos, each with a frosted glass card in a bottom corner. The
 * white frame matches the photos on the home page. On phones the card moves
 * under the photo, so the text never covers a face and always stays readable.
 * A simple steel shape drifts behind the frame of each photo.
 */
export function AboutStories() {
  return (
    <div className="space-y-6 pb-20 sm:pb-24 lg:pb-32">
      {ABOUT_STORIES.map((story, index) => {
        // The drifts repeat if a story is added, so a new story never breaks the page.
        const drift = STORY_DRIFTS[index % STORY_DRIFTS.length];
        return (
          <section key={story.eyebrow} aria-labelledby={`about-story-${index}`} className="relative isolate">
            <Container size="wide">
              <div className="rounded-[2.25rem] bg-white/70 p-2 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-3">
                <div className="relative overflow-hidden rounded-[1.75rem] bg-sand md:aspect-[16/9]">
                  <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
                    <Image
                      src={story.photo.src}
                      alt={story.photo.alt}
                      fill
                      sizes="(min-width: 1440px) 1376px, 100vw"
                      preload={index === 0}
                      className={cn("object-cover", story.focus)}
                    />
                  </div>
                  <div
                    className={cn(
                      "relative bg-white/90 p-6 sm:p-8 md:absolute md:bottom-6 md:max-w-md md:rounded-3xl md:border md:border-white/60 md:bg-white/70 md:shadow-[0_24px_60px_-30px_rgba(11,12,14,0.5)] md:backdrop-blur-xl lg:bottom-8 lg:max-w-lg lg:p-10",
                      story.side === "left" ? "md:left-6 lg:left-8" : "md:right-6 lg:right-8",
                    )}
                  >
                    <p className="s-eyebrow flex items-center gap-2 text-ink/60">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-forge" />
                      {story.eyebrow}
                    </p>
                    <h2 id={`about-story-${index}`} className="u-display mt-4 text-3xl leading-tight text-ink sm:text-4xl">
                      {story.title}
                    </h2>
                    <p className="mt-4 leading-relaxed text-graphite">{story.text}</p>
                  </div>
                </div>
              </div>
            </Container>
            <Drift shape={drift.shape} size={12} delay={index * 5} className={drift.className} />
          </section>
        );
      })}
    </div>
  );
}
