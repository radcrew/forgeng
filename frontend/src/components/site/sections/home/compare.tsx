"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronsLeftRight, X } from "lucide-react";

import { Accent, Container, Glow, Section, SectionHeading, Shape } from "@components/site/ui";
import { PATH_ROWS, PATHS, PHOTOS } from "@constants/site";
import { cn } from "@utils";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

// The Forgeng column of the table, lifted out in amber like a chosen plan.
const FORGE_COLUMN = 1;

/** One mark in the table: a check for yes, a cross for no. */
function Mark({ yes, path }: { yes: boolean; path: string }) {
  return yes ? (
    <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#16a34a]">
      <Check aria-label={`${path}: yes`} className="h-3.5 w-3.5 text-white" strokeWidth={3.5} />
    </span>
  ) : (
    <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#e5484d]/12">
      <X aria-label={`${path}: no`} className="h-3.5 w-3.5 text-[#d93036]" strokeWidth={3.5} />
    </span>
  );
}

/**
 * The problem, shown instead of told. A photo of a climber alone in a storm
 * meets a photo of a team on the summit, with a line between them that the
 * visitor moves: by hovering with a mouse, dragging with a finger, or the
 * arrow keys. Then a table compares the three ways to become an engineer.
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

  return (
    <Section id="the-problem">
      <Glow color="teal" className="top-[40%] -left-48 h-[32rem] w-[32rem]" />
      <Shape kind="cube" color="sky" size={11} blur className="top-[52%] -left-16" />
      <Shape kind="ring" color="rose" size={12} reverse className="top-[12%] -right-14" />

      <Container>
        <SectionHeading
          align="center"
          eyebrow="The problem"
          title={
            <>
              Talent is everywhere. <Accent>Chances are not.</Accent>
            </>
          }
          intro="Most graduates with real potential climb alone, and the mountain wins. Move the line to see the difference a team makes."
        />

        <div className="mt-12 rounded-[2.25rem] bg-white/70 p-2 shadow-[0_40px_80px_-50px_rgba(11,12,14,0.45)] ring-1 ring-white sm:p-3">
          <div
            ref={frame}
            onPointerDown={onPointer}
            onPointerMove={onPointer}
            className="group relative aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden rounded-[1.75rem] bg-ink select-none sm:aspect-[16/9] lg:aspect-[2.15/1]"
          >
            <Image
              src={PHOTOS.summitTeam.src}
              alt={PHOTOS.summitTeam.alt}
              fill
              sizes="(min-width: 1280px) 1240px, 100vw"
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
                sizes="(min-width: 1280px) 1240px, 100vw"
                className="object-cover object-[50%_72%] grayscale"
              />
              <span className="absolute top-5 left-5 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-ink backdrop-blur">
                Climbing alone
              </span>
            </div>

            <span aria-hidden="true" className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${split}%` }}>
              <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform group-active:scale-95 group-has-[input:focus-visible]:ring-4 group-has-[input:focus-visible]:ring-forge">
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
        </div>

        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <h3 className="u-title text-center text-2xl text-ink sm:text-3xl">Three ways up the mountain</h3>
          <table className="mt-8 w-full table-fixed border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">Learning alone, Forgeng, and a paid bootcamp, compared</caption>
            <colgroup>
              <col className="w-[46%] sm:w-[40%]" />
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
                      "px-1 pt-5 pb-4 text-center align-bottom font-semibold text-ink sm:px-3",
                      index === FORGE_COLUMN && "u-title rounded-t-3xl bg-panel-amber text-base sm:text-lg",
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
