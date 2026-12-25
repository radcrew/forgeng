import { PHOTOS, type SitePhoto } from "./photos";

// Forgeng is run by the RadCrew engineering team. This file holds the team and
// the products it has built, which students learn from and work on.

export const RADCREW_URL = "https://radcrew.org";

export interface Project {
  name: string;
  url: string;
  /** The address shown in the browser frame, without "https://". */
  domain: string;
  kind: string;
  description: string;
  image: SitePhoto;
}

export const PROJECTS: Project[] = [
  {
    name: "RadEstate",
    url: "https://real-estate-consultant-fe.vercel.app/",
    domain: "real-estate-consultant-fe.vercel.app",
    kind: "AI product",
    description:
      "A commercial real estate platform with AI fit scoring, broker-style search, and outreach drafts.",
    image: {
      src: "/site/projects/radestate.jpg",
      alt: "The RadEstate home page with the headline “Find your next commercial property with AI” and a property search bar",
      width: 1440,
      height: 717,
    },
  },
  {
    name: "CryptoPets",
    url: "https://cryptopets-playground.vercel.app/",
    domain: "cryptopets-playground.vercel.app",
    kind: "Web game",
    description:
      "A browser game of collectible pets, set on hand-crafted floating sky islands.",
    image: {
      src: "/site/projects/cryptopets.jpg",
      alt: "The CryptoPets start screen with floating sky islands, an arena, and a “Tap to enter” button",
      width: 1440,
      height: 702,
    },
  },
];

export interface TeamMember {
  name: string;
  role: string;
  photo: SitePhoto;
}

/** Sample people until the real RadCrew team is added. */
export const TEAM: TeamMember[] = [
  { name: "Martin H.", role: "Lead engineer and mentor", photo: PHOTOS.engineerOffice },
  { name: "Sofia R.", role: "Senior frontend engineer", photo: PHOTOS.womanLaptop },
  { name: "Jonas B.", role: "Backend engineer and former student", photo: PHOTOS.youngManGlasses },
];
