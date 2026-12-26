import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Support us",
  description: "Sponsor a seat, give monthly, mentor, or hire a graduate. Every kind of help keeps the program fully funded.",
};

const Page = () => (
  <PageIntro
    eyebrow="Support us"
    title={
      <>
        Help forge the next <Accent>engineer.</Accent>
      </>
    }
    intro="Sponsor a seat, give monthly, mentor, or hire a graduate. Every kind of help keeps the program fully funded."
  />
);

export default Page;
