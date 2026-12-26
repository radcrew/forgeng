import type { LucideIcon } from "lucide-react";
import { Blocks, BriefcaseBusiness, Compass, GitPullRequest, Handshake, Lightbulb } from "lucide-react";

/**
 * The big parts of Learn. Each one has its own page and appears in the
 * Learn menu in the header and as a card on the Learn page.
 */
export interface LearnTrack {
  name: string;
  href: string;
  /** One short line for the header menu. */
  short: string;
  /** A fuller sentence for the card on the Learn page. */
  text: string;
  icon: LucideIcon;
  /** The color of the glowing orb on the card, light then deep. */
  glow: [string, string];
}

/** The glowing orb behind a track's icon, in the track's own color. */
export const orbStyle = ([light, deep]: [string, string]) => ({
  background: `radial-gradient(circle at 32% 28%, ${light}, ${deep} 72%)`,
});

export const LEARN_TRACKS: LearnTrack[] = [
  {
    name: "Roles",
    href: "/learn/roles",
    short: "Pick the job you want",
    text: "Frontend, backend, AI, design, and more. See the real work of each role, and the skills it needs.",
    icon: Compass,
    glow: ["#ffd98a", "#f0531c"],
  },
  {
    name: "Job hunting",
    href: "/learn/job-hunting",
    short: "Resumes, cover letters, interviews",
    text: "Build a resume that gets read, write cover letters that fit the job, and walk into interviews ready.",
    icon: BriefcaseBusiness,
    glow: ["#9db5ee", "#3f63c4"],
  },
  {
    name: "Freelancing",
    href: "/learn/freelancing",
    short: "Win clients and keep them",
    text: "Set up a strong profile, write proposals that win, price your work, and earn great reviews.",
    icon: Handshake,
    glow: ["#9fe3c2", "#2f9e6b"],
  },
  {
    name: "Team practices",
    href: "/learn/team-practices",
    short: "Jira, pull requests, CI/CD",
    text: "Work like a professional team: tickets, commits, pull requests, reviews, and automatic releases.",
    icon: GitPullRequest,
    glow: ["#b694d6", "#734a99"],
  },
  {
    name: "Mindset",
    href: "/learn/mindset",
    short: "Ownership, curiosity, edge cases",
    text: "Think like the engineers US and Canadian companies hire: own the result, ask why, and see the business.",
    icon: Lightbulb,
    glow: ["#ffc54d", "#b98d34"],
  },
  {
    name: "Skills",
    href: "/learn#skills",
    short: "Every language and tool, one by one",
    text: "The sixteen skills every junior engineer uses at work, each with its own page.",
    icon: Blocks,
    glow: ["#f48a9e", "#c2415c"],
  },
];
