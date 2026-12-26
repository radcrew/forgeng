import type { Metadata } from "next";

import { HuntCover, HuntInterviews, HuntResume, HuntStages, HuntToolkit } from "@components/site/sections/job-hunting";
import { TrackHero } from "@components/site/sections/learn";

export const metadata: Metadata = {
  title: "Job hunting",
  description:
    "Build a resume that gets read, write cover letters that fit the job, practise every interview round, and get to the offer.",
};

const Page = () => (
  <>
    <TrackHero
      name="Job hunting"
      headline={["Get the interview,", "then get the job."]}
      intro="Skills get you ready. The job hunt gets you hired. You practise every step of it, on real job posts, with people who hire engineers."
      glows={["sky", "amber"]}
    >
      <HuntStages />
    </TrackHero>
    <HuntResume />
    <HuntCover />
    <HuntInterviews />
    <HuntToolkit />
  </>
);

export default Page;
