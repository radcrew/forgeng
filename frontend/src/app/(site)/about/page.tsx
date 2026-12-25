import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Talent is everywhere, but the chance to learn is not. We give that chance to graduates who are ready to work for it.",
};

const Page = () => (
  <PageIntro
    eyebrow="About us"
    title={
      <>
        Why we <Accent>fund</Accent> people to learn.
      </>
    }
    intro="Talent is everywhere, but the chance to learn is not. We give that chance to graduates who are ready to work for it."
  />
);

export default Page;
