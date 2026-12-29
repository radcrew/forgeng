import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SkillHero, SkillHow, SkillPath, SkillWork } from "@components/site/sections/learn";
import { ALL_SKILLS, findSkill, SKILL_DETAILS } from "@constants/site";

interface SkillPageProps {
  params: Promise<{ slug: string }>;
}

// Only the skills in the table have a page. Any other address is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => ALL_SKILLS.map(({ skill }) => ({ slug: skill.slug }));

export async function generateMetadata({ params }: SkillPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = findSkill(slug);
  const detail = SKILL_DETAILS[slug];
  if (!entry || !detail) return {};
  return { title: `Learn ${entry.skill.name}`, description: detail.intro };
}

const Page = async ({ params }: SkillPageProps) => {
  const { slug } = await params;
  const entry = findSkill(slug);
  const detail = SKILL_DETAILS[slug];
  if (!entry || !detail) notFound();

  const { skill, group } = entry;
  return (
    <>
      <SkillHero skill={skill} group={group} detail={detail} />
      <SkillHow skill={skill} detail={detail} color={group.panels[0]} />
      <SkillWork detail={detail} color={group.panels[1]} />
      <SkillPath skill={skill} detail={detail} />
    </>
  );
};

export default Page;
