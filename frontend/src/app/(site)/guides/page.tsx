import type { Metadata } from "next";

import { GuideLibrary, GuidesHero } from "@components/site/sections/guides";

export const metadata: Metadata = {
  title: "Guides",
  description: "Plain guides for everyone: how to apply, how to prepare, and how we choose students.",
};

const Page = () => (
  <>
    <GuidesHero />
    <GuideLibrary />
  </>
);

export default Page;
