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
      "Tell us who you are and where you are in your journey.",
      "Share anything you have built, even if it is small or unfinished.",
      "Say in your own words why you want this. There is no wrong answer.",
      "Send it. An engineer reads every application.",
    ],
  },
  {
    audience: "Applicants",
    title: "How we choose students",
    summary: "What we look for, and what happens after you apply.",
    minutes: 2,
    steps: [
      "We look for potential and drive, not degrees or a long CV.",
      "If your application fits, we send a short task.",
      "Then you have a video conversation with a RadCrew engineer.",
      "You get an answer within a week, with honest feedback either way.",
    ],
  },
  {
    audience: "Applicants",
    title: "Prepare for the short task",
    summary: "The task shows how you think. These habits help more than clever code.",
    minutes: 3,
    steps: [
      "Read the task twice before you write any code.",
      "Ask us if something is unclear. Asking is a good sign.",
      "Keep it simple, and make sure it works.",
      "Add a short note that explains your choices.",
      "AI tools are fine, but understand every line you send.",
    ],
  },
  {
    audience: "Applicants",
    title: "Prepare for the video conversation",
    summary: "It is a conversation, not an exam. Here is how to feel ready.",
    minutes: 2,
    steps: [
      "Find a quiet place with a steady connection.",
      "Be ready to walk through your task and your choices.",
      "Say when you do not know something. Honesty counts.",
      "Bring your own questions about the program.",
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
    summary: "Meet engineers who have already shipped real work and passed senior reviews.",
    minutes: 2,
    steps: [
      "Tell us about the role and your team.",
      "We introduce graduates whose shipped work fits the role.",
      "Read their real pull requests and the reviews they passed.",
      "Interview them as you would anyone else.",
    ],
  },
];
