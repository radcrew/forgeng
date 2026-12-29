import type { LucideIcon } from "lucide-react";
import { FolderGit2, Globe, IdCard, ListChecks, MailCheck, Scale } from "lucide-react";

/** The four stages of a job hunt, shown as a tracker in the hero. Each one jumps to its section. */
export const HUNT_STAGES: { name: string; target: string }[] = [
  { name: "Resume", target: "#resume" },
  { name: "Cover letter", target: "#cover-letter" },
  { name: "Interviews", target: "#interviews" },
  // The offer is covered by the last section, the toolkit.
  { name: "Offer", target: "#toolkit" },
];

/**
 * One resume, before and after a review, as an example for students. The
 * lines are teaching samples, not a real person's resume.
 */
export const RESUME_VERSIONS: { id: string; label: string; summary: string; lines: string[]; skills: string }[] = [
  {
    id: "before",
    label: "Before review",
    summary: "Hard-working developer looking for new opportunities.",
    lines: ["Worked on the frontend of an online store.", "Responsible for fixing bugs.", "Helped the team with different tasks."],
    skills: "React, Node, SQL, Git, Docker, AWS, Python, Java, C++, Go, Rust",
  },
  {
    id: "after",
    label: "After review",
    summary: "Junior full-stack engineer. I build and ship features on a live product, reviewed by senior engineers.",
    lines: [
      "Built the checkout payment form in React, with loading and error states, used by every customer.",
      "Found a cart rounding bug, fixed it, and added the test that keeps it fixed.",
      "Wrote the release notes and demoed each feature to the team every Friday.",
    ],
    skills: "TypeScript, React, Node.js, PostgreSQL, Git",
  },
];

export const RESUME_RULES = [
  "One page, easy to scan in ten seconds",
  "Start every line with what you did",
  "Show results, not duties",
  "List only tools you used for real",
  "Tailor the top third to each job",
];

/** A job post and a cover letter written for it. Each numbered part answers one requirement. */
export const COVER_POST = {
  title: "Junior frontend engineer",
  needs: [
    "Real experience with React, at work or on serious projects",
    "Writes tests, and cares about quality",
    "Works well in a remote team across time zones",
  ],
};

export const COVER_LETTER: { mark?: number; text: string }[] = [
  { text: "Hello Bright Cart team," },
  { mark: 1, text: "For the past months I have built React features on a live online store, from the ticket to the release." },
  { mark: 2, text: "When I fixed a cart rounding bug, I first wrote a test that showed it, so it can never come back." },
  { mark: 3, text: "My team works across three time zones, so I write clear daily updates and pull requests that need no meeting." },
  { text: "I would love to show you the checkout flow I built. Are you free for a short call this week?" },
];

export const COVER_RULES = ["Under 200 words", "One proof for each requirement", "End with an easy next step"];

/** The usual interview rounds, and how students practice each one. */
export const INTERVIEW_ROUNDS: { title: string; text: string; practice: string }[] = [
  { title: "Recruiter call", text: "Tell your story in two minutes, and ask good questions.", practice: "Mock calls with a mentor" },
  { title: "Technical screen", text: "Solve a problem out loud, and explain your thinking.", practice: "Weekly practice problems" },
  { title: "Take-home or live build", text: "Build something small, clean, and tested.", practice: "Real tasks, real reviews" },
  { title: "Code and design talk", text: "Review real code, and talk through trade-offs.", practice: "Your own pull requests" },
  { title: "Team and values", text: "Answer with real stories: the situation, your action, the result.", practice: "A story bank from your work" },
];

/** Everything else in the job hunt, each with one clear rule. */
export const HUNT_TOOLKIT: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "LinkedIn profile", text: "A clear headline, a short about section, and the work you shipped.", icon: IdCard },
  { title: "GitHub profile", text: "A few pinned projects with good readmes, not a hundred empty repositories.", icon: FolderGit2 },
  { title: "Portfolio", text: "Three pieces of real work, each with the problem, your part, and the result.", icon: Globe },
  { title: "Applying smartly", text: "Apply where you fit most of the list, and track every application in one sheet.", icon: ListChecks },
  { title: "Follow-ups", text: "A short, polite note after every interview, and one follow-up after a week.", icon: MailCheck },
  { title: "Comparing offers", text: "Look at the team, the work, and the growth, and ask questions before you say yes.", icon: Scale },
];
