import type { LucideIcon } from "lucide-react";
import { CalendarCheck, CalendarClock, Hammer, MessageSquareCode, Presentation } from "lucide-react";

/**
 * One level of the program. Each level takes the name of a color that steel
 * shows when a smith tempers it, from pale straw to deep blue. The levels,
 * their lengths, and the week below are examples until the first cohort
 * starts, so the page marks them as samples.
 */
export interface ProgramLevel {
  temper: string;
  /** The temper color, light to dark, for a metal-like swatch. */
  colors: [string, string, string];
  title: string;
  weeks: string;
  text: string;
  build: string;
  review: string;
  unlocks: string;
}

export const PROGRAM_LEVELS: [ProgramLevel, ProgramLevel, ProgramLevel, ProgramLevel] = [
  {
    temper: "Straw",
    colors: ["#fbe9b7", "#ecc66f", "#b98d34"],
    title: "Foundations",
    weeks: "Weeks 1 to 6",
    text: "Learn how a real team works: the codebase, the tools, and the habits.",
    build: "Small fixes and tests in a real product",
    review: "Every line, by a mentor",
    unlocks: "Your first feature",
  },
  {
    temper: "Bronze",
    colors: ["#e7b27a", "#b46d33", "#7a431b"],
    title: "Features",
    weeks: "Weeks 7 to 14",
    text: "Build whole features from the plan to the release, with your cohort.",
    build: "Features with tests and docs",
    review: "Every pull request, within a day",
    unlocks: "A part of the product to own",
  },
  {
    temper: "Purple",
    colors: ["#b694d6", "#734a99", "#45285f"],
    title: "Ownership",
    weeks: "Weeks 15 to 22",
    text: "Own one part of the product, and start reviewing the work of others.",
    build: "A part of the product, end to end",
    review: "Design reviews before you build",
    unlocks: "Leading a feature",
  },
  {
    temper: "Blue",
    colors: ["#9db5ee", "#3f63c4", "#22397a"],
    title: "Ready",
    weeks: "Weeks 23 to 26",
    text: "Lead a feature, prepare for interviews, and meet hiring teams.",
    build: "A feature you lead, start to finish",
    review: "Mock interviews with senior engineers",
    unlocks: "Your first job as an engineer",
  },
];

/** One day in a normal week of the program. */
export interface ProgramDay {
  day: string;
  title: string;
  text: string;
  icon: LucideIcon;
}

export const PROGRAM_WEEK: ProgramDay[] = [
  { day: "Monday", title: "Plan", text: "The cohort picks the week's tasks with a mentor.", icon: CalendarCheck },
  { day: "Tuesday", title: "Build", text: "Work on your task, and ask early when you are stuck.", icon: Hammer },
  { day: "Wednesday", title: "Mentor session", text: "One hour with a working engineer, on your questions.", icon: MessageSquareCode },
  { day: "Thursday", title: "Review", text: "Open your pull request. Fix what the review asks for.", icon: CalendarClock },
  { day: "Friday", title: "Demo", text: "Show what you shipped to the cohort and the team.", icon: Presentation },
];

/** What the stipend is, and the simple rules for keeping it. */
export const STIPEND_FACTS = [
  "No tuition, ever. The program is fully funded.",
  "A monthly stipend from your first week, so you can focus on learning.",
  "The same stipend for everyone in a cohort.",
];

export const STIPEND_RULES = [
  { title: "Show up", text: "Join your cohort's planning, mentor sessions, and demos." },
  { title: "Ship every week", text: "Open at least one pull request each week, however small." },
  { title: "Speak early", text: "Tell your mentor when life gets in the way. We will work it out together." },
];

/**
 * The background of a level card. Pale straw keeps its full gradient under
 * dark text. The darker tempers start from their middle color, so white text
 * on them stays readable.
 */
export const temperGradient = ([light, middle, dark]: ProgramLevel["colors"], index: number) =>
  index === 0
    ? `linear-gradient(150deg, ${light}, ${middle} 45%, ${dark})`
    : `linear-gradient(150deg, ${middle}, ${dark})`;

/** A level's number, from 1 to 4. */
export type LevelNumber = 1 | 2 | 3 | 4;

const LEVEL_INDEX = { 1: 0, 2: 1, 3: 2, 4: 3 } as const;

/** The level with this number. It always exists, so callers need no check. */
export const levelFor = (number: LevelNumber) => PROGRAM_LEVELS[LEVEL_INDEX[number]];
