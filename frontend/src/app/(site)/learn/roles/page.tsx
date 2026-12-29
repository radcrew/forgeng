import type { Metadata } from "next";

import { RolesBoard, RolesChooser, RolesHero } from "@components/site/sections/roles";

export const metadata: Metadata = {
  title: "Roles",
  description:
    "Frontend, backend, AI, data, DevOps, QA, and design roles. See a real working day, the skills, and the path for each one.",
};

const Page = () => (
  <>
    <RolesHero />
    <RolesBoard />
    <RolesChooser />
  </>
);

export default Page;
