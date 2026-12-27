import type { Metadata } from "next";

import { CheckEmailView } from "./check-email-view";

export const metadata: Metadata = {
  title: "Check your email",
  robots: {
    index: false,
    follow: false,
  },
};

const Page = () => <CheckEmailView />;

export default Page;
