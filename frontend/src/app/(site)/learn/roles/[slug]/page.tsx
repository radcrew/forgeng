import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RoleDay, RoleHero, RolePath, RoleWork } from "@components/site/sections/roles";
import { familyOf, findRole, ROLES } from "@constants/site";

interface RolePageProps {
  params: Promise<{ slug: string }>;
}

// Only the listed roles have a page. Any other address is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => ROLES.map((role) => ({ slug: role.slug }));

export async function generateMetadata({ params }: RolePageProps): Promise<Metadata> {
  const role = findRole((await params).slug);
  if (!role) return {};
  return { title: role.name, description: role.intro };
}

const Page = async ({ params }: RolePageProps) => {
  const role = findRole((await params).slug);
  if (!role) notFound();

  const family = familyOf(role);
  return (
    <>
      <RoleHero role={role} family={family} />
      <RoleDay role={role} panel={family.panels[0]} />
      <RoleWork role={role} panel={family.panels[1]} />
      <RolePath role={role} />
    </>
  );
};

export default Page;
