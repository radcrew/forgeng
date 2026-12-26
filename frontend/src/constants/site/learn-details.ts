/**
 * The full page for each skill on /learn/skills/[slug]. Each page follows the same
 * shape: a two-line headline, how the skill is learned in three steps, what
 * a student can do afterwards, and one real piece of work, drawn as a card.
 */

/** A piece of work: code in an editor, or words in a message. */
export type SkillSample =
  | { kind: "code"; file: string; lines: string[] }
  | { kind: "message"; label: string; text: string };

export interface SkillDetail {
  /** The first line is plain, the second is set in the brand color. */
  headline: [string, string];
  intro: string;
  /** How the skill fits into the program, beside the three steps. */
  how: string;
  steps: { title: string; text: string }[];
  /** What the three steps add up to. */
  result: string;
  outcomes: string[];
  sample: SkillSample;
  /** Slugs of skills that go well with this one. */
  related: string[];
}

export const SKILL_DETAILS: Record<string, SkillDetail> = {
  typescript: {
    headline: ["Write code", "that explains itself."],
    intro: "TypeScript adds types to JavaScript, so mistakes show up in your editor, not in front of users. Every product you work on at Forgeng uses it.",
    how: "You start on day one, reading real code. Types tell you what each function expects and returns, so a new codebase stops feeling like a maze.",
    steps: [
      { title: "Read typed code", text: "Follow types through a real codebase to see how data moves." },
      { title: "Type your changes", text: "Add types to your first fixes, and let the editor catch mistakes." },
      { title: "Model real data", text: "Describe users, orders, and errors with types the team can trust." },
    ],
    result: "You read and write typed code with confidence.",
    outcomes: [
      "Read types in an unfamiliar codebase",
      "Model data with interfaces and unions",
      "Fix type errors without reaching for any",
      "Write functions that are hard to misuse",
    ],
    sample: {
      kind: "code",
      file: "src/orders/status.ts",
      lines: [
        'type OrderStatus = "pending" | "paid" | "shipped";',
        "",
        "export function label(status: OrderStatus): string {",
        "  switch (status) {",
        '    case "pending": return "Waiting for payment";',
        '    case "paid": return "Paid, packing now";',
        '    case "shipped": return "On its way";',
        "  }",
        "}",
      ],
    },
    related: ["react", "nodejs", "testing"],
  },
  python: {
    headline: ["Automate the work", "nobody wants to do."],
    intro: "Python is the language of scripts, data, and many back ends. It reads almost like English, which makes it a fast second language after TypeScript.",
    how: "You use Python when a task needs data or automation: cleaning a file, checking a report, or building a small service.",
    steps: [
      { title: "The basics, fast", text: "Learn the syntax by comparing it with the TypeScript you know." },
      { title: "Script real chores", text: "Write scripts that clean data and save the team real hours." },
      { title: "Ship a small service", text: "Build and test a small API that a real feature depends on." },
    ],
    result: "You pick the right language for the job.",
    outcomes: [
      "Write clean, readable Python scripts",
      "Read and transform CSV and JSON data",
      "Build a small API with tests",
      "Know when Python is the better tool",
    ],
    sample: {
      kind: "code",
      file: "scripts/clean_emails.py",
      lines: [
        "import csv",
        "",
        "def clean(email: str) -> str:",
        "    return email.strip().lower()",
        "",
        'with open("signups.csv") as file:',
        '    emails = {clean(row["email"]) for row in csv.DictReader(file)}',
        "",
        'print(f"{len(emails)} unique sign-ups")',
      ],
    },
    related: ["sql", "databases", "ai-tools"],
  },
  sql: {
    headline: ["Ask the database", "the right question."],
    intro: "Almost every product keeps its data in a database, and SQL is how you ask it questions. Good SQL makes pages fast and reports right.",
    how: "You learn SQL on a real product's data, so every query answers a question someone on the team actually asked.",
    steps: [
      { title: "Read the data model", text: "Learn how tables relate, from users to orders to payments." },
      { title: "Write real queries", text: "Answer the team's questions with joins, filters, and groups." },
      { title: "Make them fast", text: "Read a query plan, and add the index that saves seconds." },
    ],
    result: "You get correct answers from data, quickly.",
    outcomes: [
      "Write joins across several tables",
      "Group and count data for reports",
      "Spot and fix slow queries",
      "Change data safely with transactions",
    ],
    sample: {
      kind: "code",
      file: "queries/top_customers.sql",
      lines: [
        "SELECT users.name, COUNT(orders.id) AS order_count",
        "FROM users",
        "JOIN orders ON orders.user_id = users.id",
        "WHERE orders.created_at > now() - interval '30 days'",
        "GROUP BY users.name",
        "ORDER BY order_count DESC",
        "LIMIT 10;",
      ],
    },
    related: ["databases", "python", "nodejs"],
  },
  react: {
    headline: ["Build interfaces", "people enjoy using."],
    intro: "React builds interfaces from small, reusable parts called components. It is the most used tool for web interfaces, and the one you meet first at Forgeng.",
    how: "You start by changing small components in a real product, and soon build whole screens that real users click through.",
    steps: [
      { title: "Read components", text: "Follow how a real screen is split into small parts." },
      { title: "Change and build", text: "Fix a component, then build new ones with state and props." },
      { title: "Make it feel right", text: "Handle loading, errors, and empty states, so nothing feels broken." },
    ],
    result: "You build screens that work for real users.",
    outcomes: [
      "Build components with state and props",
      "Handle loading, error, and empty states",
      "Make forms that are easy to use",
      "Keep screens usable with the keyboard",
    ],
    sample: {
      kind: "code",
      file: "src/components/like-button.tsx",
      lines: [
        "export function LikeButton({ count }: { count: number }) {",
        "  const [liked, setLiked] = useState(false);",
        "",
        "  return (",
        "    <button aria-pressed={liked} onClick={() => setLiked(!liked)}>",
        '      {liked ? "Liked" : "Like"} · {count + (liked ? 1 : 0)}',
        "    </button>",
        "  );",
        "}",
      ],
    },
    related: ["typescript", "nextjs", "testing"],
  },
  nextjs: {
    headline: ["Ship full web apps,", "fast by default."],
    intro: "Next.js turns React into complete web apps, with pages, data, and servers in one project. Many product teams build with it.",
    how: "You learn it inside a live app: how pages load data, where code runs, and how a feature goes from your branch to real users.",
    steps: [
      { title: "Pages and routes", text: "Learn how files become pages, and how users move between them." },
      { title: "Data on the server", text: "Load data on the server, so pages are fast and safe." },
      { title: "Release it", text: "Ship a feature from a preview link to production." },
    ],
    result: "You ship complete features, not just components.",
    outcomes: [
      "Build pages and layouts",
      "Load data on the server",
      "Choose what runs on the server and in the browser",
      "Release a feature through preview links",
    ],
    sample: {
      kind: "code",
      file: "app/orders/page.tsx",
      lines: [
        "export default async function OrdersPage() {",
        "  const orders = await getOrders();",
        "",
        "  return (",
        "    <main>",
        "      <h1>Your orders</h1>",
        "      <OrderList orders={orders} />",
        "    </main>",
        "  );",
        "}",
      ],
    },
    related: ["react", "nodejs", "typescript"],
  },
  nodejs: {
    headline: ["Build the server", "behind the screen."],
    intro: "Node.js runs TypeScript on the server. It powers the APIs that screens talk to, so you can build a feature from the button to the database.",
    how: "You build real endpoints that real screens use, with validation, errors, and tests, as a back-end engineer would.",
    steps: [
      { title: "Requests and responses", text: "Learn how an API receives a request and answers it." },
      { title: "Build an endpoint", text: "Check the input, talk to the database, and return clear errors." },
      { title: "Keep it reliable", text: "Add logs and tests, so problems show up before users see them." },
    ],
    result: "You build features from end to end.",
    outcomes: [
      "Design clear API endpoints",
      "Check input and handle errors",
      "Connect to a database safely",
      "Test an API before it ships",
    ],
    sample: {
      kind: "code",
      file: "src/orders/orders.controller.ts",
      lines: [
        '@Get(":id")',
        'async findOne(@Param("id") id: string) {',
        "  const order = await this.orders.find(id);",
        '  if (!order) throw new NotFoundException("Order not found");',
        "  return order;",
        "}",
      ],
    },
    related: ["databases", "typescript", "testing"],
  },
  databases: {
    headline: ["Model data", "that lasts."],
    intro: "A good data model keeps a product simple for years, and a bad one slows every feature. You learn to design tables, change them safely, and keep data right.",
    how: "You work with a real schema and real migrations, so you see how one change to the data reaches every part of the product.",
    steps: [
      { title: "Design tables", text: "Turn a feature into tables, keys, and relations." },
      { title: "Change safely", text: "Write migrations that change data without losing any." },
      { title: "Protect the data", text: "Use constraints and transactions, so bad data cannot get in." },
    ],
    result: "You design data the next feature can build on.",
    outcomes: [
      "Design tables and relations",
      "Write safe migrations",
      "Use indexes and constraints well",
      "Work with an ORM such as Prisma",
    ],
    sample: {
      kind: "code",
      file: "prisma/schema.prisma",
      lines: [
        "model Order {",
        "  id        String   @id @default(cuid())",
        "  user      User     @relation(fields: [userId], references: [id])",
        "  userId    String",
        "  total     Int",
        "  status    Status   @default(PENDING)",
        "  createdAt DateTime @default(now())",
        "}",
      ],
    },
    related: ["sql", "nodejs", "python"],
  },
  git: {
    headline: ["Work on one codebase", "with the whole team."],
    intro: "Git records every change to the code. With it, a whole team can work on one product at once without losing work.",
    how: "From your first day, every change you make goes through Git and a pull request, exactly as on a professional team.",
    steps: [
      { title: "Branch and commit", text: "Make small commits with clear messages on your own branch." },
      { title: "Open pull requests", text: "Describe your change so a reviewer understands it fast." },
      { title: "Solve conflicts", text: "Update your branch and solve conflicts calmly." },
    ],
    result: "Your history tells a clear story.",
    outcomes: [
      "Write clear commits and pull requests",
      "Keep branches small and up to date",
      "Solve merge conflicts",
      "Find when and why a line changed",
    ],
    sample: {
      kind: "code",
      file: "terminal",
      lines: [
        "git switch -c fix/cart-rounding",
        "git add src/cart/total.ts",
        'git commit -m "fix: round the cart total once, after tax"',
        "git push -u origin fix/cart-rounding",
      ],
    },
    related: ["code-review", "teamwork", "testing"],
  },
  testing: {
    headline: ["Prove it works.", "Keep it working."],
    intro: "Tests are small programs that check your code. They let a team change a product every day without breaking what already works.",
    how: "You write tests for your own changes from the first level, so every fix comes with proof.",
    steps: [
      { title: "Read tests", text: "Learn what the existing tests protect, and run them." },
      { title: "Test your changes", text: "Add a test that fails first, then make it pass." },
      { title: "Test what matters", text: "Choose the cases users hit, not only the easy ones." },
    ],
    result: "You ship changes with proof.",
    outcomes: [
      "Write unit tests that are easy to read",
      "Test the edge cases users hit",
      "Fix a bug by writing a failing test first",
      "Keep tests fast and reliable",
    ],
    sample: {
      kind: "code",
      file: "src/cart/total.test.ts",
      lines: [
        'describe("cartTotal", () => {',
        '  it("rounds once, after tax", () => {',
        "    const items = [{ price: 3.33 }, { price: 3.33 }, { price: 3.34 }];",
        "    expect(cartTotal(items)).toBe(11);",
        "  });",
        "});",
      ],
    },
    related: ["debugging", "typescript", "code-review"],
  },
  "ai-tools": {
    headline: ["Work faster with AI,", "and check every line."],
    intro: "AI assistants now help write, explain, and review code. Teams expect engineers to use them well, and to stay responsible for the result.",
    how: "You use AI tools on real tasks, and you build the habit that matters most: understand and test everything they suggest.",
    steps: [
      { title: "Ask well", text: "Give clear context, and ask for small, specific changes." },
      { title: "Check the output", text: "Read, run, and test every suggestion before you keep it." },
      { title: "Know the limits", text: "Learn where AI helps most, and where it is confidently wrong." },
    ],
    result: "You are faster, and still the one in charge.",
    outcomes: [
      "Write clear prompts with real context",
      "Review AI suggestions like a teammate's code",
      "Use AI to explore an unfamiliar codebase",
      "Keep secrets and private data out of prompts",
    ],
    sample: {
      kind: "message",
      label: "Your prompt to an AI assistant",
      text: "Here is our cartTotal function and its test. The test fails by one cent. Explain why, and suggest the smallest fix. Do not change the test.",
    },
    related: ["debugging", "code-review", "writing"],
  },
  debugging: {
    headline: ["Find the cause,", "not the symptom."],
    intro: "Every engineer spends a lot of time on bugs. Good debugging is a calm method: reproduce the bug, narrow it down, fix the cause, and prove it.",
    how: "You fix real bugs from real users, with a mentor who shows you how they would track each one down.",
    steps: [
      { title: "Reproduce it", text: "Make the bug happen on purpose, every time." },
      { title: "Narrow it down", text: "Use logs, breakpoints, and small experiments to find the cause." },
      { title: "Fix and prove it", text: "Fix the cause, and add a test so it never comes back." },
    ],
    result: "Bugs become puzzles, not panic.",
    outcomes: [
      "Reproduce bugs from user reports",
      "Use the debugger and logs well",
      "Read error messages and stack traces",
      "Write a test that keeps a bug fixed",
    ],
    sample: {
      kind: "code",
      file: "terminal",
      lines: [
        "TypeError: Cannot read properties of undefined (reading 'price')",
        "    at cartTotal (src/cart/total.ts:4:31)",
        "    at CheckoutPage (src/app/checkout/page.tsx:12:18)",
      ],
    },
    related: ["testing", "ai-tools", "typescript"],
  },
  "code-review": {
    headline: ["Give and take", "honest feedback."],
    intro: "In a code review, engineers read each other's changes before they ship. It is how teams share knowledge and keep quality high.",
    how: "Your work is reviewed from day one. From the third level you also review others, which teaches you to read code like a senior engineer.",
    steps: [
      { title: "Receive reviews", text: "Read comments as advice, ask why, and fix calmly." },
      { title: "Review others", text: "Look for bugs, unclear names, and missing tests." },
      { title: "Comment kindly", text: "Explain the reason, suggest a fix, and praise what is good." },
    ],
    result: "You make the whole team better.",
    outcomes: [
      "Take feedback without taking it personally",
      "Spot bugs and risks in others' code",
      "Write comments that explain why",
      "Approve a change with confidence",
    ],
    sample: {
      kind: "message",
      label: "Your review comment",
      text: "Nice, clear names here. One thing: if the cart is empty, this returns NaN. Could we return 0 instead, and add a test for it?",
    },
    related: ["git", "writing", "teamwork"],
  },
  english: {
    headline: ["Speak up in meetings,", "clearly and calmly."],
    intro: "Most remote teams work in English. You do not need perfect English. You need clear English, and the confidence to use it every day.",
    how: "You use English every day in planning, reviews, and demos, with mentors who correct you kindly and often.",
    steps: [
      { title: "Daily practice", text: "Give a short update in every planning session." },
      { title: "Technical words", text: "Learn the words engineers use, in real conversations." },
      { title: "Present your work", text: "Show what you shipped in the Friday demo." },
    ],
    result: "You are understood, and you are heard.",
    outcomes: [
      "Give a clear daily update",
      "Explain a technical problem simply",
      "Ask questions in meetings",
      "Present your work in a demo",
    ],
    sample: {
      kind: "message",
      label: "Your daily update",
      text: "Yesterday I fixed the cart rounding bug and added a test. Today I will start the discount code feature. I am blocked on the key for the payment test account.",
    },
    related: ["writing", "teamwork", "interviews"],
  },
  writing: {
    headline: ["Write docs and messages", "people actually read."],
    intro: "Remote teams run on writing: pull requests, docs, tickets, and messages. Clear writing saves everyone time and makes your work visible.",
    how: "Every pull request and update you write is reviewed for clarity, as well as for the code.",
    steps: [
      { title: "Short and clear", text: "Lead with the point, then add only what helps." },
      { title: "Pull requests and tickets", text: "Say what changed, why, and how to test it." },
      { title: "Docs", text: "Write a short guide the next person can follow." },
    ],
    result: "Your work speaks for you.",
    outcomes: [
      "Write pull requests reviewers enjoy",
      "Turn a bug into a clear ticket",
      "Write short docs with steps",
      "Send messages that need no follow-up",
    ],
    sample: {
      kind: "message",
      label: "Your pull request description",
      text: "What: round the cart total once, after tax. Why: rounding the subtotal first made some totals a cent off. Test: added a case with three items that used to fail.",
    },
    related: ["english", "code-review", "git"],
  },
  teamwork: {
    headline: ["Plan, share,", "and ask for help."],
    intro: "Software is built by teams. Knowing how to plan together, share progress, and ask for help early matters as much as writing code.",
    how: "You work in a cohort with a weekly rhythm, so teamwork is something you practise every day, not a lesson.",
    steps: [
      { title: "Plan together", text: "Break the week's work into small tasks with your cohort." },
      { title: "Share progress", text: "Say what is done and what is blocked, early and honestly." },
      { title: "Help each other", text: "Pair on hard problems, and share what you learn." },
    ],
    result: "You become the teammate everyone wants.",
    outcomes: [
      "Break work into small tasks",
      "Ask for help before you lose hours",
      "Pair program with a teammate",
      "Hand over work cleanly",
    ],
    sample: {
      kind: "message",
      label: "Your message to the cohort",
      text: "I have been stuck on the payment webhook for an hour. Can someone pair with me for 15 minutes after lunch? I will share what I have tried so far.",
    },
    related: ["english", "writing", "code-review"],
  },
  interviews: {
    headline: ["Show what you can do,", "calmly."],
    intro: "A good interview is a conversation about your work. With shipped features to talk about, you are not guessing. You are explaining what you did.",
    how: "In the last level, you practise with senior engineers who interview people as part of their job.",
    steps: [
      { title: "Tell your story", text: "Explain your journey and your shipped work in a few minutes." },
      { title: "Solve out loud", text: "Practise coding problems while you explain your thinking." },
      { title: "Mock interviews", text: "Full practice interviews, with honest feedback after each one." },
    ],
    result: "You walk in ready.",
    outcomes: [
      "Present your shipped work",
      "Think out loud while you code",
      "Answer questions with real examples",
      "Ask good questions about the team",
    ],
    sample: {
      kind: "message",
      label: "Your answer in a mock interview",
      text: "In my second level I built the discount code feature. A review showed I had missed expired codes, so I added a check and a test. Now I always ask what happens at the edges.",
    },
    related: ["english", "teamwork", "writing"],
  },
};
