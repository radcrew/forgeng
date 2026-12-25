import type { Metadata } from "next";

import { siteFontClass } from "@components/site/fonts";
import {
  Accent,
  Badge,
  ButtonLink,
  Card,
  CardScroller,
  Container,
  Highlight,
  LogoStrip,
  PhotoFrame,
  SampleNote,
  Section,
  SectionHeading,
} from "@components/site/ui";
import { PHOTO_CREDITS, PHOTOS } from "@constants/site";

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
];

const PORTRAITS = [
  { photo: PHOTOS.womanBlazer, name: "Amara O.", role: "Backend engineer" },
  { photo: PHOTOS.manSmiling, name: "Daniel C.", role: "Frontend engineer" },
  { photo: PHOTOS.womanWhiteShirt, name: "Lena M.", role: "QA automation engineer" },
  { photo: PHOTOS.womanBraids, name: "Grace M.", role: "Data engineer" },
  { photo: PHOTOS.youngManGlasses, name: "Tomas R.", role: "Mobile engineer" },
];

const SCENES = [
  PHOTOS.pairCoding,
  PHOTOS.developersAtDesks,
  PHOTOS.whiteboardSession,
  PHOTOS.hackathon,
  PHOTOS.chalkboardPlanning,
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-8">
      <h2 className="text-sm font-semibold tracking-[0.18em] text-steel uppercase">{title}</h2>
      <div className="mt-8">{children}</div>
    </div>
  );
}

const Page = () => (
  <div className={`${siteFontClass} bg-cream`}>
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
                  We <Highlight>pay you</Highlight> to become an engineer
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
            <Badge>Free for students</Badge>
            <SampleNote />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-3xl bg-ink p-8">
            <ButtonLink href="#" variant="light" arrow>
              Apply now
            </ButtonLink>
            <ButtonLink href="#" variant="outline-light">
              Read the stories
            </ButtonLink>
            <Badge tone="ink">On ink</Badge>
          </div>
        </Block>

        <Block title="Cards and photos">
          <div className="grid gap-6 md:grid-cols-3">
            <Card href="#">
              <PhotoFrame
                photo={PHOTOS.pairCoding}
                aspect="aspect-[16/10]"
                sizes="(min-width: 768px) 30vw, 100vw"
                className="rounded-none"
              />
              <div className="p-6">
                <p className="u-title text-xl text-ink">A card that is a link</p>
                <p className="mt-2 text-graphite">It lifts a little on hover.</p>
              </div>
            </Card>
            <Card className="p-6">
              <p className="u-display text-5xl text-ink">64</p>
              <p className="mt-3 font-semibold text-ink">A plain card</p>
              <p className="mt-1 text-graphite">For a number, a step, or a short fact.</p>
            </Card>
            <PhotoFrame
              photo={PHOTOS.whiteboardSession}
              aspect="aspect-[4/5] md:aspect-auto"
              sizes="(min-width: 768px) 30vw, 100vw"
              caption={<p className="font-semibold">A photo with a caption</p>}
            />
          </div>
        </Block>

        <Block title="Sideways card scroller">
          <CardScroller label="Sample students">
            {PORTRAITS.map((p) => (
              <PhotoFrame
                key={p.name}
                photo={p.photo}
                aspect="aspect-[4/5]"
                focus="top"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
                caption={
                  <>
                    <p className="u-title text-lg">{p.name}</p>
                    <p className="text-sm text-white/75">{p.role}</p>
                  </>
                }
              />
            ))}
          </CardScroller>
        </Block>

        <Block title="Logo strip">
          <LogoStrip
            label="Our graduates now work at"
            items={["Northwind", "Halcyon Labs", "Brightpath", "Copperline", "Meridian", "Tessellate"]}
          />
        </Block>

        <Block title="Photo set">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {SCENES.map((photo) => (
              <li key={photo.src}>
                <PhotoFrame photo={photo} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 18vw, 45vw" className="rounded-2xl" />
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
  </div>
);

export default Page;
