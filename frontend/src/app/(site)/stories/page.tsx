import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Stories",
  description: "Graduates in their own words: where they started, what they built, and where they work now.",
};

const Page = () => (
  <PageIntro
    eyebrow="Stories"
    title={
      <>
        People we have <Accent>forged.</Accent>
      </>
    }
    intro="Graduates in their own words: where they started, what they built, and where they work now."
  />
);

export default Page;
