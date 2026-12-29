/** One small task, and the questions a curious engineer asks before starting it. */
export const CURIOUS_TASK = "Add a discount code field to the checkout.";

export const CURIOUS_QUESTIONS = [
  "Who asked for it, and why now?",
  "What if the code has expired?",
  "Can two codes be used together?",
  "What happens on a slow phone?",
  "How will we know it worked?",
  "Who do I tell when it ships?",
];

/** The same moments, handled two ways. The right side is what companies hire for. */
export const OWNERSHIP_ROWS: { waits: string; owns: string }[] = [
  { waits: "The ticket is unclear, so I wait.", owns: "The ticket is unclear, so I ask two questions today." },
  { waits: "It works on my laptop. Done.", owns: "It works for users, it is tested, and it is released. Done." },
  { waits: "That bug is not in my code.", owns: "I found a bug. I report it, or I fix it." },
  { waits: "I am stuck, so I keep trying alone.", owns: "I have been stuck for an hour, so I ask, with what I tried." },
];

/** The edge cases of one input field, pinned around it. */
export const EDGE_FIELD = { label: "Discount code", value: "SPRING25" };

export const EDGE_CASES = [
  "Empty",
  "Lowercase or extra spaces",
  "Expired code",
  "Pressed twice",
  "Slow network",
  "Session timed out",
  "A very long paste",
  "Another time zone",
];

/** How one code change travels to a business result. */
export const BUSINESS_CHAIN: { label: string; text: string }[] = [
  { label: "The change", text: "The checkout loads two seconds faster." },
  { label: "The user", text: "Fewer people give up before they pay." },
  { label: "The business", text: "More orders from the same visitors." },
];

/** The habits of an engineer who thinks about production, not only the code. */
export const PRODUCTION_HABITS = [
  "Logs that explain what happened",
  "Alerts before users complain",
  "Feature flags for risky changes",
  "A plan to roll back",
  "Watching the release after it ships",
];

/** A sample working day with a team in Toronto, from a student's time zone. The hours are in the student's local time. */
export const OVERLAP = {
  you: { label: "Your day", from: 8, to: 17 },
  team: { label: "Team in Toronto", from: 15, to: 24 },
};

export const REMOTE_HABITS: { title: string; text: string }[] = [
  { title: "Write it down", text: "Clear written updates, so nobody needs a meeting to know where things are." },
  { title: "Be reliable", text: "Say when it will be done, and be done then, or say early that it will not." },
  { title: "Be direct and kind", text: "Say what you think, politely, and ask questions early." },
  { title: "Use the overlap", text: "Save the live talks for the shared hours, and do focused work in the rest." },
];
