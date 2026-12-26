"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, ChevronsLeftRight, X } from "lucide-react";

import { Accent, Container, Section, SectionHeading, Shape } from "@components/site/ui";
import { ALONE, FORGED, PHOTOS } from "@constants/site";
import { cn } from "@utils";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * The problem, shown instead of told: one photo of a climber alone in a storm
 * and one of a team on the summit, with a line between them that the visitor
 * moves. A mouse moves it by hovering, a finger by dragging, and the keyboard
 * with the arrow keys of the hidden slider. Below, each wall a graduate hits
 * alone sits next to the way the forge removes it, and the side in view is
 * lifted.
 */
export function Compare() {
  // How much of the photo, from the left, shows the climber alone.
  const [split, setSplit] = useState(50);
  const frame = useRef<HTMLDivElement>(null);

  const moveTo = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (box) setSplit(clamp(((clientX - box.left) / box.width) * 100));
  };

  const onPointer = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" || event.buttons > 0) moveTo(event.clientX);
  };

  // The side that fills most of the photo is lifted in the list below.
  const aloneInView = split > 50;
  const lifted = "shadow-[0_18px_40px_-24px_rgba(11,12,14,0.45)] ring-2 ring-ink/10 md:-translate-y-1";

  return (
    <Section id="the-problem">
      <Shape kind="cube" color="forge" size={7} className="top-24 -right-8" />
      <Shape kind="sphere" color="teal" size={5} className="bottom-40 -left-6" />

      <Container size="wide">
        <SectionHeading
          eyebrow="The problem"
          title={
            <>
              Talent is everywhere. <Accent>Chances are not.</Accent>
            </>
          }
          intro="Most graduates with real potential climb alone, and the mountain wins. Move the line to see what changes when you are forged with a team."
        />

        <div
          ref={frame}
          onPointerDown={onPointer}
          onPointerMove={onPointer}
          className="group relative mt-12 aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden rounded-[2rem] bg-ink select-none sm:aspect-[16/9] lg:aspect-[21/9]"
        >
          <Image
            src={PHOTOS.summitTeam.src}
            alt={PHOTOS.summitTeam.alt}
            fill
            sizes="(min-width: 1920px) 1800px, 100vw"
            className="object-cover object-[50%_62%]"
          />
          <span className="absolute top-5 right-5 rounded-full bg-forge px-4 py-2 text-sm font-semibold text-ink">
            Forged together
          </span>

          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <Image
              src={PHOTOS.climbAlone.src}
              alt={PHOTOS.climbAlone.alt}
              fill
              sizes="(min-width: 1920px) 1800px, 100vw"
              className="object-cover object-[50%_72%] grayscale"
            />
            <span className="absolute top-5 left-5 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-ink backdrop-blur">
              Climbing alone
            </span>
          </div>

          <span aria-hidden="true" className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${split}%` }}>
            <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform group-has-[input:focus-visible]:ring-4 group-has-[input:focus-visible]:ring-forge group-active:scale-95">
              <ChevronsLeftRight className="h-6 w-6" />
            </span>
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(split)}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-label="Compare climbing alone with being forged together"
            aria-valuetext={`${Math.round(split)}% climbing alone`}
            className="sr-only"
          />
        </div>

        <ul className="mt-10 grid gap-8 md:gap-4 lg:gap-5">
          {ALONE.map((wall, index) => {
            const answer = FORGED[index];
            return (
              <li key={wall.title} className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-6">
                <div className={cn("rounded-3xl bg-sand p-6 transition duration-300", aloneInView && lifted)}>
                  <p className="flex items-center gap-2 font-semibold text-ink">
                    <X aria-hidden="true" className="h-5 w-5 text-steel" />
                    {wall.title}
                  </p>
                  <p className="mt-2 leading-relaxed text-graphite">{wall.text}</p>
                </div>
                <ArrowRight aria-hidden="true" className="mx-auto h-5 w-5 rotate-90 text-forge-deep md:h-6 md:w-6 md:rotate-0" />
                <div className={cn("rounded-3xl bg-glow p-6 transition duration-300", !aloneInView && lifted)}>
                  <p className="flex items-center gap-2 font-semibold text-ink">
                    <Check aria-hidden="true" className="h-5 w-5 text-forge-deep" strokeWidth={3} />
                    {answer.title}
                  </p>
                  <p className="mt-2 leading-relaxed text-graphite">{answer.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
