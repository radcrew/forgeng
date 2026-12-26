import type { Metadata } from "next";

import {
  Accent,
  Badge,
  ButtonLink,
  CheckItem,
  Container,
  LogoStrip,
  panelStyles,
  PanelHeading,
  PhotoFrame,
  SampleNote,
  Section,
  SectionHeading,
} from "@components/site/ui";
import { PHOTO_CREDITS, PHOTOS, STACK } from "@constants/site";

// A working page for the team, not for visitors.
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: "cream", className: "bg-cream", note: "Main background" },
  { name: "sand", className: "bg-sand", note: "Second background" },
  { name: "ink", className: "bg-ink", note: "Text and main action" },
  { name: "forge", className: "bg-forge", note: "The fire. Actions and accents" },
  { name: "forge-deep", className: "bg-forge-deep", note: "Forge as text on light grounds" },
  { name: "glow", className: "bg-glow", note: "Highlighted words" },
  { name: "quench", className: "bg-quench", note: "Brand cyan, used rarely" },
  { name: "line", className: "bg-line", note: "Borders and rules" },
  { name: "panel-amber", className: "bg-panel-amber", note: "Step panel one" },
  { name: "panel-teal", className: "bg-panel-teal", note: "Step panel two" },
  { name: "panel-rose", className: "bg-panel-rose", note: "Step panel three" },
  { name: "panel-sky", className: "bg-panel-sky", note: "Step panel four" },
  { name: "leaf", className: "bg-leaf", note: "Checks and passing states" },
  { name: "paper-warm", className: "bg-paper-warm", note: "Cards on cream" },
];

const SCENES = [PHOTOS.whiteboardSession, PHOTOS.chalkboardPlanning, PHOTOS.helpingHand];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-8">
      <h2 className="text-sm font-semibold tracking-[0.18em] text-steel uppercase">{title}</h2>
      <div className="mt-8">{children}</div>
    </div>
  );
}

const Page = () => (
  <Section>
    <Container className="space-y-20">
      <SectionHeading
        level={1}
        eyebrow="Design system"
        title={
          <>
            Engineers aren&apos;t taught. They&apos;re <Accent>forged.</Accent>
          </>
        }
        intro="Every building block of the public site on one page. Check a change here before it reaches a real page."
      />

      <Block title="Colors">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLORS.map((c) => (
            <li key={c.name}>
              <div className={`h-20 rounded-2xl border border-line ${c.className}`} />
              <p className="mt-3 font-semibold text-ink">{c.name}</p>
              <p className="text-sm text-steel">{c.note}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Type">
        <div className="space-y-10">
          <SectionHeading
            eyebrow="Section heading"
            title={
              <>
                A <Accent>fully funded</Accent> path to engineering
              </>
            }
            intro="The intro under a heading. It says in one or two plain sentences why the section matters."
          />
          <SectionHeading
            align="center"
            title={
              <>
                Centered, with an <Accent>accent</Accent> word
              </>
            }
            intro="Centered headings suit short bands, such as a final call to action."
          />
        </div>
      </Block>

      <Block title="Buttons and badges">
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="#" size="lg" arrow>
            Apply now
          </ButtonLink>
          <ButtonLink href="#" variant="forge" size="lg">
            Support us
          </ButtonLink>
          <ButtonLink href="#" variant="outline" size="lg">
            See how it works
          </ButtonLink>
          <ButtonLink href="#" size="md">
            Small button
          </ButtonLink>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Badge live>Applications open</Badge>
          <Badge>Fully funded</Badge>
          <SampleNote />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-3xl bg-ink p-8">
          <ButtonLink href="#" variant="light" arrow>
            Apply now
          </ButtonLink>
          <ButtonLink href="#" variant="outline-light">
            See the program
          </ButtonLink>
          <Badge tone="ink">On ink</Badge>
        </div>
      </Block>

      <Block title="Panels">
        <div className={`grid gap-10 lg:grid-cols-2 lg:items-center ${panelStyles("amber")}`}>
          <div>
            <PanelHeading eyebrow="A panel" title="Big, colored, and almost full width." />
          </div>
          <ul className="grid gap-3">
            <CheckItem>A checklist line</CheckItem>
            <CheckItem>Another line, a little longer, to show the wrap</CheckItem>
          </ul>
        </div>
      </Block>

      <Block title="Logo strip">
        <LogoStrip label="The tools students ship with" items={STACK} />
      </Block>

      <Block title="Photo set">
        <ul className="grid gap-4 sm:grid-cols-3">
          {SCENES.map((photo) => (
            <li key={photo.src}>
              <PhotoFrame photo={photo} aspect="aspect-[4/3]" sizes="(min-width: 640px) 30vw, 100vw" className="rounded-2xl" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-steel">
          Photos from Unsplash by{" "}
          {[...new Set(PHOTO_CREDITS.map((c) => c.photographer))].join(", ")}. Used under the
          Unsplash License.
        </p>
      </Block>
    </Container>
  </Section>
);

export default Page;
