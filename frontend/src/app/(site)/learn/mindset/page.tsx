import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Mindset",
  description: "Own the result, ask why, look for the edge cases, and see the business behind every task.",
};

const Page = () => (
  <PageIntro
    eyebrow="Mindset"
    title={
      <>
        Think like the engineers <Accent>companies hire.</Accent>
      </>
    }
    intro="Own the result, ask why, look for the edge cases, and see the business behind every task."
  />
);

export default Page;
