import type { Metadata } from "next";

import { AboutApproach, AboutHero, AboutStories, AboutTeam } from "@components/site/sections/about";

export const metadata: Metadata = {
  title: "About",
  description: "Talent is everywhere, but the chance to learn is not. We give that chance to graduates who are ready to work for it.",
};

const Page = () => (
  <>
    <AboutHero />
    <AboutStories />
    <AboutApproach />
    <AboutTeam />
  </>
);

export default Page;
