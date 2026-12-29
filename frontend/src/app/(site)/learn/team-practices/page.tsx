import type { Metadata } from "next";

import { TrackHero } from "@components/site/sections/learn";
import { TeamBoard, TeamCode, TeamPipeline, TeamTicket, TeamWeek } from "@components/site/sections/team-practices";

export const metadata: Metadata = {
  title: "Team practices",
  description:
    "Work like a professional team: clear tickets, small commits, good pull requests, CI/CD, and a calm team rhythm.",
};

const Page = () => (
  <>
    <TrackHero
      name="Team practices"
      headline={["Work like a", "professional team."]}
      intro="Good code is half the job. The other half is how a team works together. You use the same tools and habits as real engineering teams, from your first week."
      glows={["amber", "sky"]}
    >
      <TeamBoard />
    </TrackHero>
    <TeamTicket />
    <TeamCode />
    <TeamPipeline />
    <TeamWeek />
  </>
);

export default Page;
