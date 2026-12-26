import type { Metadata } from "next";

import { PageIntro } from "@components/site/sections";
import { Accent } from "@components/site/ui";
import { CONTACT_EMAIL } from "@constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about applying, supporting, or hiring a graduate. We read every message.",
};

const Page = () => (
  <PageIntro
    eyebrow="Contact"
    title={
      <>
        Talk to <Accent>us.</Accent>
      </>
    }
    intro={
      <>
        Questions about applying, supporting, or hiring a graduate? Write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        . We read every message.
      </>
    }
  />
);

export default Page;
