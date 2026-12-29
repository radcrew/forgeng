import type { Metadata } from "next";

import { FreeJourney, FreePricing, FreeProfile, FreeProposal } from "@components/site/sections/freelancing";
import { TrackHero } from "@components/site/sections/learn";

export const metadata: Metadata = {
  title: "Freelancing",
  description:
    "Build a strong freelance profile, write proposals that win, price your work, and keep clients coming back.",
};

const Page = () => (
  <>
    <TrackHero
      name="Freelancing"
      headline={["Win clients,", "and keep them."]}
      intro="Many engineers start their career with freelance work. You learn to find good clients, win their trust, and deliver like a professional."
      glows={["rose", "teal"]}
    >
      <FreeProfile />
    </TrackHero>
    <FreeProposal />
    <FreePricing />
    <FreeJourney />
  </>
);

export default Page;
