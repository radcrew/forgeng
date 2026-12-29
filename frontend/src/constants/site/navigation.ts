import { LEARN_TRACKS, type LearnTrack } from "./learn-tracks";

export interface SiteLink {
  label: string;
  href: string;
}

/** A header tab. A tab with a menu opens a large panel of links on wide screens. */
export interface NavItem extends SiteLink {
  menu?: LearnTrack[];
  /** A short list of extra links in the side column of the menu. */
  menuLinks?: SiteLink[];
}

/** The side column of the Learn menu: where to begin. */
const LEARN_START_LINKS: SiteLink[] = [
  { label: "Learn overview", href: "/learn" },
  { label: "A day in each role", href: "/learn#roles" },
  { label: "The four levels", href: "/program#levels" },
];

/** The tabs in the header. "Support us" and "Apply" are buttons beside them. */
export const MAIN_NAV: NavItem[] = [
  { label: "Learn", href: "/learn", menu: LEARN_TRACKS, menuLinks: LEARN_START_LINKS },
  { label: "Program", href: "/program" },
  { label: "Guides", href: "/guides" },
  { label: "FAQ", href: "/faq" },
  { label: "About us", href: "/about" },
];

export const APPLY_LINK: SiteLink = { label: "Apply", href: "/sign-up" };
export const SUPPORT_LINK: SiteLink = { label: "Support us", href: "/support" };
export const SIGN_IN_LINK: SiteLink = { label: "Sign in", href: "/sign-in" };

export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "Explore",
    links: MAIN_NAV.filter((link) => link.href !== "/faq" && link.href !== "/about"),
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

export interface SocialLink extends SiteLink {
  /** The network's logo from Simple Icons (CC0), drawn in a 24 by 24 box. */
  icon: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/forgeng",
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "GitHub",
    href: "https://github.com/forgeng",
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "X",
    href: "https://x.com/forgeng",
    icon: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  },
];

export const LEGAL_LINKS: SiteLink[] = [
  { label: "Terms of service", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
];

export const CONTACT_EMAIL = "hello@forgeng.com";
