import type { LucideIcon } from "lucide-react";
import { CalendarClock, Clock, Repeat } from "lucide-react";

/** The student's own freelance profile, drawn in the hero. It is a sample to fill in, not a real person. */
export const FREELANCE_PROFILE = {
  title: "Full-stack engineer · React and Node.js",
  overview: "I build and fix web apps for small businesses. Clear updates, tested code, and no surprises.",
  skills: ["React", "Node.js", "PostgreSQL", "Testing"],
  facts: [
    { label: "Portfolio", value: "3 real projects" },
    { label: "Available", value: "30 hours a week" },
    { label: "Replies", value: "Within a day" },
  ],
};

/** A client's job post, and a proposal written for it. Each line has a note that explains why it works. */
export const CLIENT_POST = "Our online store's checkout is slow and sometimes fails. We need help this week.";

export const PROPOSAL: { text: string; note: string }[] = [
  { text: "Hi, a slow checkout loses customers every day, so I would start there first.", note: "Opens with their problem, not with you." },
  { text: "I recently fixed a similar checkout on a live store. The cause was one slow database query.", note: "One proof, close to their case." },
  { text: "My plan: on day one I find the cause. On day two I fix it, test it, and send a short report.", note: "A small, clear plan." },
  { text: "Could you share the store link? I can send my first findings within a day.", note: "Ends with an easy next step." },
];

/** Three ways to price freelance work, and when each one fits. */
export const PRICING_MODELS: { title: string; fits: string; tip: string; icon: LucideIcon }[] = [
  {
    title: "Hourly",
    fits: "The work is unclear, or it keeps changing.",
    tip: "Share a short log of your hours every week.",
    icon: Clock,
  },
  {
    title: "Fixed price",
    fits: "The scope is clear, and the result is easy to check.",
    tip: "Split it into milestones, and write down what is not included.",
    icon: CalendarClock,
  },
  {
    title: "Monthly retainer",
    fits: "The client needs steady help, month after month.",
    tip: "Agree on the hours and the reply time up front.",
    icon: Repeat,
  },
];

/** The journey with one client, from the first call to the next job. */
export const CLIENT_JOURNEY: { id: string; label: string; text: string; tips: string[] }[] = [
  {
    id: "call",
    label: "Discovery call",
    text: "Listen more than you talk. Find the real problem behind the request.",
    tips: ["Ask what success looks like", "Ask about the deadline and who decides", "Repeat the problem back in your own words"],
  },
  {
    id: "proposal",
    label: "Proposal",
    text: "Write a short plan for their problem, with one proof that you can do it.",
    tips: ["Open with their problem", "Offer a small first milestone", "End with an easy next step"],
  },
  {
    id: "contract",
    label: "Contract and milestones",
    text: "Agree on the scope, the milestones, and how changes are handled, in writing.",
    tips: ["Write down what is not included", "One milestone per checkable result", "Agree on how you will share updates"],
  },
  {
    id: "delivery",
    label: "Delivery",
    text: "Ship in small steps, and send updates before the client has to ask.",
    tips: ["A short update every few days", "Raise problems early, with a suggestion", "Hand over clean code and notes"],
  },
  {
    id: "review",
    label: "Review and repeat",
    text: "Finish well, ask for a review, and offer the next useful step.",
    tips: ["Ask for a review when they are happy", "Suggest one next improvement", "Keep in touch, kindly and rarely"],
  },
];

export const CLIENT_RULES = ["Reply within a day", "Update before they ask", "Say no to work you cannot do well", "Never go quiet on a deadline"];
