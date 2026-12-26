import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Laptop,
  MessagesSquare,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import { Logo } from "@components/brand/logo";
import { Accent, ButtonLink, Container, Glow, Shape } from "@components/site/ui";
import { APPLY_LINK, CONTACT_EMAIL, FOOTER_COLUMNS, LEGAL_LINKS, SOCIAL_LINKS } from "@constants/site";

// The reasons people write to the team, so each visitor sees their own.
const REASONS = [
  { icon: GraduationCap, label: "Questions about applying" },
  { icon: HeartHandshake, label: "Sponsoring a student" },
  { icon: MessagesSquare, label: "Mentoring a cohort" },
  { icon: BriefcaseBusiness, label: "Hiring a graduate" },
];

// What every student gets, repeated as a quiet row of facts in the footer.
const FACTS = [
  { icon: Wallet, title: "No tuition", text: "Fully funded" },
  { icon: HandCoins, title: "Monthly stipend", text: "For every student" },
  { icon: Laptop, title: "Fully remote", text: "Learn from anywhere" },
  { icon: ShieldCheck, title: "Senior review", text: "On every task" },
];

/** The "Let's talk" panel that ends every page, before the site links. */
function ContactPanel() {
  return (
    <section
      aria-labelledby="contact-title"
      className="relative overflow-hidden rounded-[2rem] bg-forge px-6 py-12 text-ink shadow-[0_40px_80px_-50px_rgba(176,58,12,0.7)] sm:px-12 sm:py-16 lg:px-16"
    >
      <Shape kind="stairs" color="amber" size={18} className="top-1/2 right-[18%] -translate-y-1/2 md:hidden lg:block" />
      <Shape kind="hex" color="rose" size={11} reverse className="right-[4%] bottom-6 md:hidden lg:block" />

      <div className="relative max-w-xl">
        <p className="s-eyebrow text-ink/70">Let&apos;s talk</p>
        <h2 id="contact-title" className="u-display mt-5 text-5xl leading-[1] sm:text-6xl">
          We are here to help.
        </h2>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {REASONS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 font-medium">
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="light" size="lg" arrow>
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
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate pt-8 pb-6 sm:pb-8">
      <Glow color="forge" className="top-0 left-1/2 h-[30rem] w-[min(60rem,100%)] -translate-x-1/2" />
      <Shape kind="cube" color="teal" size={9} reverse blur className="top-[6%] -left-12" />
      <Container>
        <ContactPanel />

        <div className="mt-6 rounded-[2rem] bg-[#fffdf6] px-6 py-10 shadow-[0_20px_50px_-40px_rgba(11,12,14,0.4)] sm:px-10 sm:py-12 lg:px-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Logo size={28} />
                <span className="u-display text-xl text-ink">Forgeng</span>
              </Link>
              <p className="u-title mt-5 max-w-xs text-xl leading-snug text-ink">
                Fully funded engineers, <Accent>forged</Accent> on real work.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-4 inline-block text-graphite underline-offset-4 hover:text-ink hover:underline"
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

            <div className="sm:col-span-2 lg:col-span-1">
              <ButtonLink href={APPLY_LINK.href} arrow>
                Apply now
              </ButtonLink>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 lg:flex lg:gap-12">
              {FACTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-forge-deep" />
                  <span>
                    <span className="block text-sm font-semibold text-ink">{title}</span>
                    <span className="block text-xs text-steel">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/program" className="group inline-flex items-center gap-2 text-sm font-medium text-graphite hover:text-ink">
              See how the program works
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 text-sm text-steel md:flex-row md:items-center md:justify-between">
            <p>
              © {year} Forgeng. Run by the RadCrew engineering team. Photos from Unsplash.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="flex gap-6">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="flex gap-2" aria-label="Forgeng on social media">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} (opens in a new tab)`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-graphite transition-colors hover:border-ink hover:text-ink"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                        <path d={link.icon} fill="currentColor" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
