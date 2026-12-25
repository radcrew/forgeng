import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Support us",
  description: "Donate, mentor, hire a graduate, or sponsor a student. Every kind of help keeps the program free.",
};

const Page = () => (
  <PageIntro
    eyebrow="Support us"
    title={
      <>
        Help forge the next <Accent>engineer.</Accent>
      </>
    }
    intro="Donate, mentor, hire a graduate, or sponsor a student. Every kind of help keeps the program free."
  />
);

export default Page;
