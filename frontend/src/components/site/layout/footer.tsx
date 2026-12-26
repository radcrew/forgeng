import Link from "next/link";
import { BriefcaseBusiness, GraduationCap, HeartHandshake, Mail, MessagesSquare } from "lucide-react";

import { Logo } from "@components/brand/logo";
import { Accent, ButtonLink, Container, Glow, Shape } from "@components/site/ui";
import {
  APPLY_LINK,
  CONTACT_EMAIL,
  FOOTER_COLUMNS,
  LEGAL_LINKS,
  SOCIAL_LINKS,
} from "@constants/site";

// The reasons people write to the team, so each visitor sees their own.
const REASONS = [
  { icon: GraduationCap, label: "Questions about applying" },
  { icon: HeartHandshake, label: "Sponsoring a student" },
  { icon: MessagesSquare, label: "Mentoring a cohort" },
  { icon: BriefcaseBusiness, label: "Hiring a graduate" },
];

/** The "Let's talk" panel that ends every page, before the site links. */
function ContactPanel() {
  return (
    <section
      aria-labelledby="contact-title"
      className="relative overflow-hidden rounded-[2rem] bg-forge px-6 py-12 text-ink sm:px-12 sm:py-16 lg:px-16 lg:py-20"
    >
      <span aria-hidden="true" className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-panel-amber/40 blur-[90px]" />
      <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <p className="s-eyebrow text-ink/70">Let&apos;s talk</p>
          <h2 id="contact-title" className="u-display mt-5 text-5xl leading-[1] sm:text-6xl lg:text-7xl">
            We are here to help.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/80">
            Whether you want to apply, fund a seat, mentor, or hire, a real engineer from the team
            reads every message.
          </p>
          <ul className="mt-8 grid max-w-lg gap-x-6 gap-y-3 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 font-medium">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg" arrow>
              Get in touch
            </ButtonLink>
            <ButtonLink
              href={APPLY_LINK.href}
              variant="outline"
              size="lg"
              className="border-ink/40 bg-transparent hover:border-ink hover:bg-white/20"
            >
              Apply as a student
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-[1.75rem] bg-cream p-7 shadow-[0_30px_60px_-30px_rgba(80,20,0,0.55)] sm:p-9">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-paper">
            <Mail aria-hidden="true" className="h-5 w-5" />
          </span>
          <p className="s-eyebrow mt-6 text-ink/55">Write to us</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="u-title mt-3 block text-2xl break-all text-ink underline-offset-4 hover:underline sm:text-3xl"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="mt-3 leading-relaxed text-graphite">We reply within two working days.</p>
          <div className="mt-7 border-t border-line pt-6">
            <p className="font-semibold text-ink">Looking for a quick answer?</p>
            <Link href="/faq" className="mt-1 inline-block text-graphite underline underline-offset-4 hover:text-ink">
              Read the questions we hear most
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate pt-8 pb-6 sm:pb-8">
      <Glow color="forge" className="top-0 left-1/2 h-[30rem] w-[min(60rem,100%)] -translate-x-1/2" />
      <Shape kind="hex" color="amber" size={14} className="top-[38%] -left-28" />
      <Shape kind="cube" color="rose" size={9} reverse blur className="top-[4%] -right-10" />
      <Container>
        <ContactPanel />

        <div className="mt-8 rounded-[2rem] bg-[#fffdf6] px-6 py-12 shadow-[0_20px_50px_-40px_rgba(11,12,14,0.4)] sm:px-10 lg:px-12">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Logo size={28} />
                <span className="u-display text-xl text-ink">Forgeng</span>
              </Link>
              <p className="u-title mt-5 max-w-xs text-xl leading-snug text-ink">
                Fully funded engineers, <Accent>forged</Accent> on real work.
              </p>
              <p className="mt-3 max-w-xs leading-relaxed text-graphite">
                A remote apprenticeship run by the RadCrew engineering team.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-5 inline-block font-medium text-ink underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="s-eyebrow text-ink/55">{column.title}</p>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-graphite transition-colors hover:text-forge-deep">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-2" aria-label="Forgeng on social media">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-medium text-graphite transition-colors hover:border-ink hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 text-sm text-steel sm:flex-row sm:items-center sm:gap-6">
              <ul className="flex gap-6">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p>© {year} Forgeng</p>
            </div>
          </div>

          <p className="mt-8 text-xs text-steel">Photos from Unsplash, used under the Unsplash License.</p>
        </div>
      </Container>
    </footer>
  );
}
