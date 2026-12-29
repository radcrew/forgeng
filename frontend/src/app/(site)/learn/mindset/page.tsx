import type { Metadata } from "next";

import { TrackHero } from "@components/site/sections/learn";
import { MindBusiness, MindEdges, MindMap, MindOwnership, MindRemote } from "@components/site/sections/mindset";

export const metadata: Metadata = {
  title: "Mindset",
  description:
    "Ownership, curiosity, edge cases, and business sense: the habits US and Canadian companies look for in the engineers they hire.",
};

const Page = () => (
  <>
    <TrackHero
      name="Mindset"
      headline={["Think like the engineers", "companies keep."]}
      intro="Skills get you hired. Mindset gets you trusted. These are the habits US and Canadian companies look for, and you practice them on every task."
      glows={["teal", "rose"]}
    >
      <MindMap />
    </TrackHero>
    <MindOwnership />
    <MindEdges />
    <MindBusiness />
    <MindRemote />
  </>
);

export default Page;
