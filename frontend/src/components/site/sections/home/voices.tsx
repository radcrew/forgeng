import Image from "next/image";

import { Accent, ButtonLink, Container, SampleNote, Section, SectionHeading, Shape } from "@components/site/ui";
import { VOICES, type Voice } from "@constants/site";

/**
 * One tall card: the photo blurred as a dark background, the same photo
 * sharp inside a framed window, then the quote, the name, and the role.
 */
function VoiceCard({ voice }: { voice: Voice }) {
  return (
    <figure className="relative isolate flex h-[29rem] w-[17rem] shrink-0 flex-col overflow-hidden rounded-3xl bg-ink p-5 text-paper sm:w-[18.5rem]">
      <Image
        src={voice.photo.src}
        alt=""
        fill
        sizes="300px"
        className="-z-20 scale-125 object-cover opacity-60 blur-2xl"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/10 via-ink/40 to-ink/90" />

      <div className="relative mx-auto mt-2 aspect-[5/6] w-[72%] shrink-0 overflow-hidden rounded-[2rem] ring-1 ring-white/70 ring-offset-4 ring-offset-transparent">
        <Image
          src={voice.photo.src}
          alt={voice.photo.alt}
          fill
          sizes="250px"
          className="object-cover object-[50%_20%]"
        />
      </div>

      <blockquote className="u-title mt-auto pt-5 text-lg leading-snug text-paper">
        &ldquo;{voice.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-3">
        <span className="block font-semibold">{voice.name}</span>
        <span className="block text-xs text-white/65">{voice.role}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Graduates and supporters in their own words, in a row that drifts slowly
 * sideways. It pauses on hover. With reduced motion it stands still and
 * scrolls by hand.
 */
export function Voices() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-4 pr-4">
      {VOICES.map((voice) => (
        <li key={voice.name}>
          <VoiceCard voice={voice} />
        </li>
      ))}
    </ul>
  );

  return (
    <Section>
      <Shape kind="hex" color="rose" size={13} className="top-6 right-[4%]" />
      <Shape kind="sphere" color="amber" size={7} blur reverse className="top-24 left-[6%]" />
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Stories"
          title={
            <>
              Hear from people the forge <Accent>changed.</Accent>
            </>
          }
          intro="Graduates who started with no experience, and the supporters who made their training possible."
        />
        <div className="mt-6 text-center">
          <SampleNote>Sample stories</SampleNote>
        </div>
      </Container>

      <div className="s-marquee-mask mt-12 overflow-x-clip">
        <div className="s-marquee s-marquee-slow flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>

      <div className="mt-12 text-center">
        <ButtonLink href="/stories" variant="outline" arrow>
          Read all stories
        </ButtonLink>
      </div>
    </Section>
  );
}
