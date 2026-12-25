import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Learn",
  description: "Every skill a junior engineer needs at work, from programming languages and React to AI tools, Git, and clear communication.",
};

const Page = () => (
  <PageIntro
    eyebrow="Learn"
    title={
      <>
        Everything you need to <Accent>get hired.</Accent>
      </>
    }
    intro="Every skill a junior engineer needs at work, from programming languages and React to AI tools, Git, and clear communication."
  />
);

export default Page;
