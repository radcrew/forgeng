import type { Metadata } from "next";

import { FaqHero, FaqLibrary } from "@components/site/sections/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers for students and for supporters. If your question is not here, write to us.",
};

const Page = () => (
  <>
    <FaqHero />
    <FaqLibrary />
  </>
);

export default Page;
