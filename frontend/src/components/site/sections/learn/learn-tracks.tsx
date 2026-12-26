import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Accent, Container, Section } from "@components/site/ui";
import { LEARN_TRACKS, orbStyle } from "@constants/site";

// The skills table is on this same page, so its card is left out here.
const TRACKS = LEARN_TRACKS.filter((track) => track.href.startsWith("/learn/"));

/**
 * The big parts of Learn as glowing cards on one dark panel. Each card has a
 * soft orb of light in its own color, which grows a little on hover.
 */
export function LearnTracks() {
  return (
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container size="wide">
        <div className="s-on-dark relative overflow-hidden rounded-[2.5rem] bg-ink px-5 py-14 text-paper sm:px-10 sm:py-16 lg:py-20 xl:px-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="s-eyebrow text-white/55">What you learn</p>
            <h2 className="u-display mt-5 text-4xl leading-[1.04] text-balance sm:text-5xl">
              More than code. Everything the <Accent>job</Accent> asks for.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Companies hire people who can do the work, find the work, and work well with others.
              So you learn all three.
            </p>
          </div>

          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 sm:max-lg:[&>li:last-of-type:nth-of-type(odd)]:col-span-2">
            {TRACKS.map(({ name, href, text, icon: Icon, glow }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-[1.75rem] bg-white/[0.06] p-6 ring-1 lg:p-5 xl:p-6 ring-white/10 transition-colors hover:bg-white/[0.1]"
                >
                  <span className="relative flex h-16 items-center sm:h-24 sm:justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute hidden h-20 w-20 rounded-full opacity-60 blur-2xl sm:block transition-transform duration-500 group-hover:scale-125"
                      style={{ background: glow[1] }}
                    />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl" style={orbStyle(glow)}>
                      <Icon aria-hidden="true" className="h-7 w-7 text-white" />
                    </span>
                  </span>
                  <h3 className="u-title mt-4 text-2xl sm:mt-6 lg:text-xl xl:text-2xl">{name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{text}</p>
                  <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-forge">
                    Explore
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
