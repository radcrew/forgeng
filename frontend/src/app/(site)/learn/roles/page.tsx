import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Roles",
  description: "Frontend, backend, AI, design, and more. See the real work of each role, and the skills it needs.",
};

const Page = () => (
  <PageIntro
    eyebrow="Roles"
    title={
      <>
        Pick the job you want, <Accent>then learn the work.</Accent>
      </>
    }
    intro="Frontend, backend, AI, design, and more. See the real work of each role, and the skills it needs."
  />
);

export default Page;
