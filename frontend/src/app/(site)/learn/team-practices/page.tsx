import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "Team practices",
  description: "Tickets, commits, pull requests, reviews, and automatic releases, the way real teams use them.",
};

const Page = () => (
  <PageIntro
    eyebrow="Team practices"
    title={
      <>
        Work like <Accent>a professional team.</Accent>
      </>
    }
    intro="Tickets, commits, pull requests, reviews, and automatic releases, the way real teams use them."
  />
);

export default Page;
