/**
 * The skills a junior engineer needs at work, shown as an alloy: each skill
 * is an element tile, and the four groups mix into one engineer. `level` is
 * the program level where a student first uses the skill, from 1 to 4.
 */
export interface Skill {
  symbol: string;
  name: string;
  text: string;
  level: 1 | 2 | 3 | 4;
}

export interface SkillGroup {
  name: string;
  text: string;
  /** The tile color, written out in full so Tailwind can see the class. */
  tile: string;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Languages",
    text: "The words you write software in.",
    tile: "bg-panel-amber/45",
    skills: [
      { symbol: "Ts", name: "TypeScript", text: "Safe, readable code for the web.", level: 1 },
      { symbol: "Py", name: "Python", text: "Scripts, data, and back ends.", level: 2 },
      { symbol: "Sq", name: "SQL", text: "Ask a database the right question.", level: 2 },
    ],
  },
  {
    name: "Product",
    text: "The parts real users touch.",
    tile: "bg-panel-sky/40",
    skills: [
      { symbol: "Re", name: "React", text: "Interfaces built from small parts.", level: 1 },
      { symbol: "Nx", name: "Next.js", text: "Full web apps, fast by default.", level: 2 },
      { symbol: "Nd", name: "Node.js", text: "Servers and APIs in TypeScript.", level: 2 },
      { symbol: "Db", name: "Databases", text: "Model data that lasts.", level: 3 },
    ],
  },
  {
    name: "Craft",
    text: "How professionals work every day.",
    tile: "bg-panel-teal/35",
    skills: [
      { symbol: "Gt", name: "Git", text: "Branches, pull requests, history.", level: 1 },
      { symbol: "Te", name: "Testing", text: "Prove it works, keep it working.", level: 1 },
      { symbol: "Ai", name: "AI tools", text: "Work faster, and check the output.", level: 2 },
      { symbol: "Dg", name: "Debugging", text: "Find the cause, not the symptom.", level: 2 },
      { symbol: "Cr", name: "Code review", text: "Give and take honest feedback.", level: 3 },
    ],
  },
  {
    name: "People",
    text: "What gets you hired and keeps you growing.",
    tile: "bg-panel-rose/35",
    skills: [
      { symbol: "En", name: "English", text: "Clear in meetings and in writing.", level: 1 },
      { symbol: "Wr", name: "Writing", text: "Docs and messages people read.", level: 2 },
      { symbol: "Tw", name: "Teamwork", text: "Plan, share, and ask for help.", level: 1 },
      { symbol: "Iv", name: "Interviews", text: "Show what you can do, calmly.", level: 4 },
    ],
  },
];
