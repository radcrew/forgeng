import type { Metadata } from "next";

import { ProgramHero, ProgramLevels, ProgramReview, ProgramStipend, ProgramWeek } from "@components/site/sections/program";

export const metadata: Metadata = {
  title: "Program",
  description: "The cohort journey step by step: each level, what you build, how mentors review it, and how the stipend works.",
};

const Page = () => (
  <>
    <ProgramHero />
    <ProgramLevels />
    <ProgramWeek />
    <ProgramReview />
    <ProgramStipend />
  </>
);

export default Page;
