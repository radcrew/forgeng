import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about applying, supporting, or hiring a graduate. We read every message.",
};

const Page = () => (
  <PageIntro
    eyebrow="Contact"
    title={
      <>
        Talk to <Accent>us.</Accent>
      </>
    }
    intro="Questions about applying, supporting, or hiring a graduate. We read every message."
  />
);

export default Page;
