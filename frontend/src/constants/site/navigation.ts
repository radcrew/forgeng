export interface SiteLink {
  label: string;
  href: string;
}

/** The tabs in the header. "Support us" and "Apply" are buttons beside them. */
export const MAIN_NAV: SiteLink[] = [
  { label: "Learn", href: "/learn" },
  { label: "Program", href: "/program" },
  { label: "Guides", href: "/guides" },
  { label: "Stories", href: "/stories" },
  { label: "FAQ", href: "/faq" },
];

export const APPLY_LINK: SiteLink = { label: "Apply", href: "/sign-up" };
export const SUPPORT_LINK: SiteLink = { label: "Support us", href: "/support" };
export const SIGN_IN_LINK: SiteLink = { label: "Sign in", href: "/sign-in" };

export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "Explore",
    links: MAIN_NAV.filter((link) => link.href !== "/faq"),
  },
  {
    title: "Get involved",
    links: [{ label: "Apply as a student", href: APPLY_LINK.href }, SUPPORT_LINK, SIGN_IN_LINK],
  },
  {
    title: "Forgeng",
    links: [
      { label: "About", href: "/about" },
      { label: "RadCrew team", href: "https://radcrew.org" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const SOCIAL_LINKS: SiteLink[] = [
  { label: "X", href: "https://x.com/forgeng" },
  { label: "GitHub", href: "https://github.com/forgeng" },
  { label: "LinkedIn", href: "https://linkedin.com/company/forgeng" },
];

export const LEGAL_LINKS: SiteLink[] = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export const CONTACT_EMAIL = "hello@forgeng.com";
