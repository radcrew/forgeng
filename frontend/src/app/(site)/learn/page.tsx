import type { Metadata } from "next";

import { LearnAlloy, LearnHero, LearnMethod, LearnRoles, LearnTracks } from "@components/site/sections/learn";

export const metadata: Metadata = {
  title: "Learn",
  description: "Pick a role, learn the skills and habits companies expect, and practise job hunting and freelancing on real work.",
};

const Page = () => (
  <>
    <LearnHero />
    <LearnTracks />
    <LearnRoles />
    <LearnAlloy />
    <LearnMethod />
  </>
);

export default Page;
