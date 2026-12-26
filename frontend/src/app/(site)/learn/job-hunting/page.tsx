import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Job hunting",
  description: "Build a resume that gets read, write cover letters that fit the job, and walk into interviews ready.",
};

const Page = () => (
  <PageIntro
    eyebrow="Job hunting"
    title={
      <>
        Get the interview, <Accent>then get the job.</Accent>
      </>
    }
    intro="Build a resume that gets read, write cover letters that fit the job, and walk into interviews ready."
  />
);

export default Page;
