import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Guides",
  description: "Plain guides for everyone: how to apply, how to prepare, and how we choose students.",
};

const Page = () => (
  <PageIntro
    eyebrow="Guides"
    title={
      <>
        Start here, <Accent>step by step.</Accent>
      </>
    }
    intro="Plain guides for everyone: how to apply, how to prepare, and how we choose students."
  />
);

export default Page;
