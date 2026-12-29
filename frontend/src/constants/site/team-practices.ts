/** The columns of a task board, and the one ticket that moves across it, shown in the hero. */
export const BOARD_COLUMNS = ["To do", "In progress", "In review", "Done"];

/** One well-written ticket, as a teaching sample. */
export const SAMPLE_TICKET = {
  key: "SHOP-142",
  title: "Show a clear error when a payment fails",
  type: "Bug",
  points: 3,
  why: "When a card is declined, the page just stops. Customers try again and again, or leave.",
  criteria: [
    "The customer sees why the payment failed, in plain words",
    "The form keeps everything they typed",
    "They can try another card without reloading",
    "The failure is logged with its reason",
  ],
};

export const TICKET_RULES = [
  "Say the problem, not only the fix",
  "Write how we know it is done",
  "Keep it small enough for a few days",
  "Move it on the board as you work",
];

/** A short git history in the Conventional Commits style the team uses. */
export const COMMIT_LOG: { hash: string; message: string }[] = [
  { hash: "a41c9e2", message: "fix: keep the form values when a payment fails" },
  { hash: "7d03b18", message: "feat: show the decline reason in plain words" },
  { hash: "e92f5a0", message: "test: cover declined, expired, and network errors" },
  { hash: "3b6d7c4", message: "chore: log payment failures with their reason" },
];

/** The pull request for the ticket, with its sections, checks, and review. */
export const SAMPLE_PR = {
  title: "Show a clear error when a payment fails",
  sections: [
    { label: "What", text: "A readable error, kept form values, and a retry with another card." },
    { label: "Why", text: "Customers left the checkout when a card was declined. Fixes SHOP-142." },
    { label: "How to test", text: "Use the declined test card on the preview link, then try a valid one." },
  ],
  checks: ["Lint", "Tests", "Build", "Preview"],
};

/** The steps every change passes through, from a push to the release. */
export const PIPELINE_STEPS: { title: string; text: string }[] = [
  { title: "Push", text: "You push your branch." },
  { title: "Lint", text: "Style and simple mistakes." },
  { title: "Test", text: "Every test, on every change." },
  { title: "Build", text: "The app builds cleanly." },
  { title: "Preview", text: "A live link to try it." },
  { title: "Release", text: "Merged, shipped, watched." },
];

/** A normal week on the team, with its meetings. Most of the week stays free for focused work. */
export const TEAM_WEEK: { day: string; events: { time: string; title: string; tone: "amber" | "sky" | "rose" | "teal" }[] }[] = [
  { day: "Mon", events: [{ time: "09:30", title: "Stand-up", tone: "amber" }, { time: "11:00", title: "Planning", tone: "sky" }] },
  { day: "Tue", events: [{ time: "09:30", title: "Stand-up", tone: "amber" }] },
  { day: "Wed", events: [{ time: "09:30", title: "Stand-up", tone: "amber" }, { time: "15:00", title: "Pair review", tone: "teal" }] },
  { day: "Thu", events: [{ time: "09:30", title: "Stand-up", tone: "amber" }] },
  { day: "Fri", events: [{ time: "09:30", title: "Stand-up", tone: "amber" }, { time: "14:00", title: "Demo", tone: "rose" }, { time: "15:00", title: "Retro", tone: "sky" }] },
];

export const TEAM_HABITS: { title: string; text: string }[] = [
  { title: "Stand-up", text: "Two minutes: what you did, what is next, and what blocks you." },
  { title: "Planning", text: "Pick the tickets for the week, and split the big ones." },
  { title: "Demo", text: "Show what you shipped, on the real product." },
  { title: "Retro", text: "What went well, what did not, and one thing to change." },
];
