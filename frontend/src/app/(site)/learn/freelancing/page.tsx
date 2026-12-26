import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Freelancing",
  description: "Set up a strong profile, write proposals that win, price your work, and earn great reviews.",
};

const Page = () => (
  <PageIntro
    eyebrow="Freelancing"
    title={
      <>
        Win clients, <Accent>and keep them.</Accent>
      </>
    }
    intro="Set up a strong profile, write proposals that win, price your work, and earn great reviews."
  />
);

export default Page;
