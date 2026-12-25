import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Program",
  description: "The cohort journey step by step: each level, what you build, how mentors review it, and how the stipend works.",
};

const Page = () => (
  <PageIntro
    eyebrow="The program"
    title={
      <>
        From your first task to your <Accent>first job.</Accent>
      </>
    }
    intro="The cohort journey step by step: each level, what you build, how mentors review it, and how the stipend works."
  />
);

export default Page;
