import type { Metadata } from "next";
import { ArrowRight, BriefcaseBusiness, HandCoins, MessagesSquare, Repeat } from "lucide-react";

import { PageIntro } from "@components/site/sections";
import { Accent, Container, Section } from "@components/site/ui";
import { CONTACT_EMAIL, HELP_WAYS } from "@constants/site";

export const metadata: Metadata = {
  title: "Support us",
  description: "Sponsor a seat, give monthly, mentor, or hire a graduate. Every kind of help keeps the program fully funded.",
};

// One icon per way to help, in the order of HELP_WAYS, as on the home page.
const ICONS = [HandCoins, Repeat, MessagesSquare, BriefcaseBusiness];

/** An email to the team with the way to help as its subject. */
const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const Page = () => (
  <>
    <PageIntro
      eyebrow="Support us"
      title={
        <>
          Help forge the next <Accent>engineer.</Accent>
        </>
      }
      intro={
        <>
          Sponsor a seat, give monthly, mentor, or hire a graduate. Every kind of help keeps the program
          fully funded. Pick one below, or write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </>
      }
    />
    <Section className="pt-0 sm:pt-0 lg:pt-0">
      <Container>
        <ul className="grid gap-3 sm:grid-cols-2">
          {HELP_WAYS.map((way, index) => {
            const Icon = ICONS[index];
            return (
              <li key={way.title}>
                <a
                  href={mailto(way.title)}
                  className="group flex h-full flex-col rounded-3xl bg-sand p-6 transition-colors hover:bg-glow"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-paper">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="u-title text-lg text-ink">{way.title}</span>
                  </span>
                  <span className="mt-3 flex-1 leading-relaxed text-graphite">{way.text}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    {way.action}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  </>
);

export default Page;
