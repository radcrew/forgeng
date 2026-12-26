import Link from "next/link";

import { Logo } from "@components/brand/logo";
import { Accent, ButtonLink, Container, Shape } from "@components/site/ui";
import {
  APPLY_LINK,
  CONTACT_EMAIL,
  FOOTER_COLUMNS,
  LEGAL_LINKS,
  SOCIAL_LINKS,
  SUPPORT_LINK,
} from "@constants/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pt-8 pb-6 sm:pb-8">
      <Container>
        {/* The promise once more, with both paths, for people who read to the end. */}
        <div className="relative overflow-hidden rounded-[2rem] bg-forge px-6 py-14 text-ink sm:px-12 sm:py-16 lg:px-16">
          <Shape kind="sphere" color="amber" size={16} className="-right-10 -bottom-16" />
          <Shape kind="cube" color="rose" size={5} reverse className="top-10 right-[22rem]" />
          <div className="relative max-w-2xl">
            <p className="s-eyebrow text-ink/70">Join the forge</p>
            <p className="u-display mt-5 text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">
              Engineers aren&apos;t taught. They&apos;re forged.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={APPLY_LINK.href} size="lg" arrow>
                Apply as a student
              </ButtonLink>
              <ButtonLink
                href={SUPPORT_LINK.href}
                variant="outline"
                size="lg"
                className="border-ink/40 bg-transparent hover:border-ink hover:bg-white/20"
              >
                {SUPPORT_LINK.label}
              </ButtonLink>
            </div>
          </div>
        </div>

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
