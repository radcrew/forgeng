import Link from "next/link";

import { Logo } from "@components/brand/logo";
import { Accent, ButtonLink, Container } from "@components/site/ui";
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
    <footer className="bg-ink pt-20 pb-10 text-paper sm:pt-24">
      <Container>
        {/* The promise once more, with both paths, for people who read to the end. */}
        <div className="flex flex-col gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <p className="u-display max-w-2xl text-4xl leading-[1.05] text-paper sm:text-5xl">
            Engineers aren&apos;t taught. They&apos;re <Accent>forged.</Accent>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={APPLY_LINK.href} variant="light" size="lg" arrow>
              Apply as a student
            </ButtonLink>
            <ButtonLink href={SUPPORT_LINK.href} variant="outline-light" size="lg">
              {SUPPORT_LINK.label}
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo size={28} />
              <span className="u-display text-xl text-paper">Forgeng</span>
            </Link>
            <p className="mt-5 max-w-xs leading-relaxed text-white/60">
              A fully funded, remote apprenticeship for graduates with potential. Run by the
              RadCrew engineering team.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-block font-medium text-paper underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
                {column.title}
              </p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/75 transition-colors hover:text-forge">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Forgeng on social media">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-sm font-medium text-white/80 transition-colors hover:bg-forge hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 text-sm text-white/50 sm:flex-row sm:items-center sm:gap-6">
            <ul className="flex gap-6">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p>© {year} Forgeng</p>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/40">
          Photos from Unsplash, used under the Unsplash License.
        </p>
      </Container>
    </footer>
  );
}
