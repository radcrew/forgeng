import type { PanelColor } from "./panels";
import type { LevelNumber } from "./program";

/**
 * The skills a junior engineer needs at work, shown as an alloy: each skill
 * is an element tile, and the four groups mix into one engineer. `level` is
 * the program level where a student first uses the skill, from 1 to 4.
 */
export interface Skill {
  /** The address of the skill's own page, under /learn/skills. */
  slug: string;
  symbol: string;
  name: string;
  text: string;
  level: LevelNumber;
}

export interface SkillGroup {
  name: string;
  text: string;
  /** The tile color, written out in full so Tailwind can see the class. */
  tile: string;
  /** The two solid panel colors on each skill page of this group. */
  panels: [PanelColor, PanelColor];
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Languages",
    text: "The words you write software in.",
    tile: "bg-panel-amber/45",
    panels: ["amber", "teal"],
    skills: [
      { symbol: "Ts", slug: "typescript", name: "TypeScript", text: "Safe, readable code for the web.", level: 1 },
      { symbol: "Py", slug: "python", name: "Python", text: "Scripts, data, and back ends.", level: 2 },
      { symbol: "Sq", slug: "sql", name: "SQL", text: "Ask a database the right question.", level: 2 },
    ],
  },
  {
    name: "Product",
    text: "The parts real users touch.",
    tile: "bg-panel-sky/40",
    panels: ["sky", "amber"],
    skills: [
      { symbol: "Re", slug: "react", name: "React", text: "Interfaces built from small parts.", level: 1 },
      { symbol: "Nx", slug: "nextjs", name: "Next.js", text: "Full web apps, fast by default.", level: 2 },
      { symbol: "Nd", slug: "nodejs", name: "Node.js", text: "Servers and APIs in TypeScript.", level: 2 },
      { symbol: "Db", slug: "databases", name: "Databases", text: "Model data that lasts.", level: 3 },
    ],
  },
  {
    name: "Craft",
    text: "How professionals work every day.",
    tile: "bg-panel-teal/35",
    panels: ["teal", "rose"],
    skills: [
      { symbol: "Gt", slug: "git", name: "Git", text: "Branches, pull requests, history.", level: 1 },
      { symbol: "Te", slug: "testing", name: "Testing", text: "Prove it works, keep it working.", level: 1 },
      { symbol: "Ai", slug: "ai-tools", name: "AI tools", text: "Work faster, and check the output.", level: 2 },
      { symbol: "Dg", slug: "debugging", name: "Debugging", text: "Find the cause, not the symptom.", level: 2 },
      { symbol: "Cr", slug: "code-review", name: "Code review", text: "Give and take honest feedback.", level: 3 },
    ],
  },
  {
    name: "People",
    text: "What gets you hired and keeps you growing.",
    tile: "bg-panel-rose/35",
    panels: ["rose", "sky"],
    skills: [
      { symbol: "En", slug: "english", name: "English", text: "Clear in meetings and in writing.", level: 1 },
      { symbol: "Wr", slug: "writing", name: "Writing", text: "Docs and messages people read.", level: 2 },
      { symbol: "Tw", slug: "teamwork", name: "Teamwork", text: "Plan, share, and ask for help.", level: 1 },
      { symbol: "Iv", slug: "interviews", name: "Interviews", text: "Show what you can do, calmly.", level: 4 },
    ],
  },
];

/** Every skill with its group, in the order of the table. */
export const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.skills.map((skill) => ({ skill, group })));

/** Finds a skill and its group by the address of its page. */
export const findSkill = (slug: string) => ALL_SKILLS.find((entry) => entry.skill.slug === slug);
