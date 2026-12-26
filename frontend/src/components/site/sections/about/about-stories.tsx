import Image from "next/image";

import { Container } from "@components/site/ui";
import { ABOUT_STORIES } from "@constants/site";
import { cn } from "@utils";

/**
 * Large rounded photos, each with a frosted glass card in a bottom corner.
 * On phones the card moves under the photo, so the text never covers a face
 * and always stays readable.
 */
export function AboutStories() {
  return (
    <div className="space-y-6 pb-20 sm:pb-24 lg:pb-32">
      {ABOUT_STORIES.map((story, index) => (
        <section key={story.eyebrow} aria-labelledby={`about-story-${index}`}>
          <Container>
            <div className="relative overflow-hidden rounded-[2rem] bg-sand md:aspect-[16/9]">
              <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
                <Image
                  src={story.photo.src}
                  alt={story.photo.alt}
                  fill
                  sizes="(min-width: 1280px) 1200px, 100vw"
                  preload={index === 0}
                  className="object-cover"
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
          </Container>
        </section>
      ))}
    </div>
  );
}
