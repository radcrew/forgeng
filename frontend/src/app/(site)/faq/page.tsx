import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers for students and for supporters. If your question is not here, write to us.",
};

const Page = () => (
  <PageIntro
    eyebrow="FAQ"
    title={
      <>
        Questions, <Accent>answered.</Accent>
      </>
    }
    intro="Answers for students and for supporters. If your question is not here, write to us."
  />
);

export default Page;
