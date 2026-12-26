import type { Metadata } from "next";

import { LearnAlloy, LearnHero, LearnMethod } from "@components/site/sections/learn";

export const metadata: Metadata = {
  title: "Learn",
  description: "Every skill a junior engineer needs at work, from programming languages and React to AI tools, Git, and clear communication.",
};

const Page = () => (
  <>
    <LearnHero />
    <LearnAlloy />
    <LearnMethod />
  </>
);

export default Page;
