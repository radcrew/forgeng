/** Who a guide is written for. The Guides page filters by these. */
export type GuideAudience = "Applicants" | "Supporters" | "Hiring teams";

export const GUIDE_AUDIENCES: GuideAudience[] = ["Applicants", "Supporters", "Hiring teams"];

/** A short guide: a plan for one goal, in a few plain steps. */
export interface Guide {
  audience: GuideAudience;
  title: string;
  summary: string;
  minutes: number;
  steps: string[];
}

export const GUIDES: Guide[] = [
  {
    audience: "Applicants",
    title: "How to apply",
    summary: "The whole application, from start to send. It is free and takes about ten minutes.",
    minutes: 2,
    steps: [
      "Create an account with your email, GitHub, or Google.",
      "Add your name, your country, and a Telegram or WhatsApp contact.",
      "Link your GitHub or LinkedIn if you have them, even with small or unfinished work.",
      "Record a video of up to one minute: who you are and why you want this. There is no wrong answer.",
      "Send it. An engineer reviews every application.",
    ],
  },
  {
    audience: "Applicants",
    title: "How we choose students",
    summary: "What we look for, and what happens after you apply.",
    minutes: 2,
    steps: [
      "We look for potential and drive, not degrees or a long CV.",
      "A RadCrew engineer reviews your profile and your video.",
      "We send you the decision by email.",
      "If you are accepted, you join the next cohort with a monthly stipend.",
    ],
  },
  {
    audience: "Applicants",
    title: "Prepare your video",
    summary: "It is a hello, not an exam. Here is how to feel ready.",
    minutes: 2,
    steps: [
      "Find a quiet place with good light and a steady connection.",
      "Allow the camera when your browser asks.",
      "Say who you are and why you want to join, in under a minute.",
      "Be yourself. There is no need to make it formal.",
    ],
  },
  {
    audience: "Supporters",
    title: "How sponsoring a seat works",
    summary: "Fund one student from their first task to their first job.",
    minutes: 2,
    steps: [
      "Choose to sponsor a whole seat, or give monthly.",
      "Your gift covers a student's training and stipend.",
      "You get a progress update every month.",
      "You hear when your student starts their first job.",
    ],
  },
  {
    audience: "Supporters",
    title: "Becoming a mentor",
    summary: "Your experience is the training. A few hours a week is enough.",
    minutes: 2,
    steps: [
      "Tell us about your experience and the time you can give.",
      "Meet the team and the cohort you will join.",
      "Review pull requests and answer questions each week.",
      "Join a demo day when you can, and see the work you shaped.",
    ],
  },
  {
    audience: "Hiring teams",
    title: "Hiring a graduate",
    summary: "Meet our first graduates when they finish: engineers who have shipped real work and passed senior reviews.",
    minutes: 2,
    steps: [
      "Tell us about the role and your team.",
      "When a cohort finishes, we introduce graduates whose shipped work fits the role.",
      "Read their real pull requests and the reviews they passed.",
      "Interview them as you would anyone else.",
    ],
  },
];
