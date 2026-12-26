/** The three families of roles. Each family has its own two panel colors. */
export interface RoleFamily {
  id: "engineering" | "data" | "design";
  name: string;
  text: string;
  panels: [string, string];
}

export const ROLE_FAMILIES: RoleFamily[] = [
  {
    id: "engineering",
    name: "Engineering",
    text: "You build the product: the screens, the servers, and the apps.",
    panels: ["bg-panel-amber", "bg-panel-teal"],
  },
  {
    id: "data",
    name: "Data, AI, and cloud",
    text: "You make the product smart, reliable, and fast to ship.",
    panels: ["bg-panel-sky", "bg-panel-amber"],
  },
  {
    id: "design",
    name: "Design",
    text: "You decide how the product looks, feels, and works for people.",
    panels: ["bg-panel-rose", "bg-panel-sky"],
  },
];

/**
 * The roles a student can train for. `day` is a normal working day in the
 * role. `skills` are slugs of skill pages, and `related` are slugs of other
 * roles. `featured` roles appear in the auto-playing tabs on the Learn page.
 */
export interface Role {
  slug: string;
  name: string;
  family: RoleFamily["id"];
  short: string;
  headline: [string, string];
  intro: string;
  day: { time: string; text: string }[];
  /** The main duties of the job, as a checklist. */
  work: string[];
  tools: string[];
  skills: string[];
  /** What you build in this role in each of the four levels. */
  levels: [string, string, string, string];
  related: string[];
  featured?: boolean;
}

export const ROLES: Role[] = [
  {
    slug: "frontend-engineer",
    name: "Frontend engineer",
    family: "engineering",
    short: "Builds the screens people click, tap, and read.",
    headline: ["Build the part of the product", "people actually see."],
    intro:
      "Frontend engineers turn designs into fast, clear screens that work on every device. Every product team needs them, and good ones are always in demand.",
    day: [
      { time: "09:30", text: "Stand-up with the team. You share yesterday's progress on the checkout page." },
      { time: "11:00", text: "Build the new payment form in React, with loading and error states." },
      { time: "16:00", text: "Open a pull request with screenshots, and answer the review comments." },
    ],
    work: [
      "Turn a Figma design into a working, responsive screen",
      "Handle loading, empty, and error states, not only the happy path",
      "Connect screens to the API, and keep data in sync",
      "Keep pages fast and usable with a keyboard and a screen reader",
    ],
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Figma"],
    skills: ["typescript", "react", "nextjs", "testing", "git", "code-review"],
    levels: [
      "Fix small layout bugs and copy changes on a live product",
      "Build a full screen from a design, with its states",
      "Own a feature on the client, from the ticket to the release",
      "Lead a frontend change, and review others' work",
    ],
    related: ["fullstack-engineer", "ui-ux-designer", "mobile-developer"],
    featured: true,
  },
  {
    slug: "backend-engineer",
    name: "Backend engineer",
    family: "engineering",
    short: "Builds the servers, APIs, and data behind every screen.",
    headline: ["Build the engine", "behind every screen."],
    intro:
      "Backend engineers design the APIs, data, and rules a product runs on. When it is done well, nobody notices. When it breaks, everybody does.",
    day: [
      { time: "09:30", text: "Stand-up. You pick up the ticket to speed up the orders API." },
      { time: "11:00", text: "Find the slow query, add an index, and prove it with a test." },
      { time: "15:30", text: "Watch the release go out, and check the logs and alerts after it." },
    ],
    work: [
      "Design and build clear, safe APIs",
      "Model data, and change it without losing any",
      "Handle errors, retries, and limits for real traffic",
      "Read logs and metrics to find problems before users do",
    ],
    tools: ["Node.js", "NestJS", "PostgreSQL", "Docker", "Redis"],
    skills: ["nodejs", "typescript", "databases", "sql", "testing", "debugging"],
    levels: [
      "Fix small API bugs, with a test for each",
      "Build a new endpoint with validation and tests",
      "Own a backend feature, with its data and migrations",
      "Improve speed and reliability, and review others' work",
    ],
    related: ["fullstack-engineer", "java-developer", "devops-engineer"],
    featured: true,
  },
  {
    slug: "fullstack-engineer",
    name: "Full-stack engineer",
    family: "engineering",
    short: "Builds a feature from the button to the database.",
    headline: ["Build a whole feature,", "end to end."],
    intro:
      "Full-stack engineers work on both sides of a product. Startups and small teams love them, because one person can ship a feature from the idea to the release.",
    day: [
      { time: "09:30", text: "Plan the discount code feature with the designer and the product manager." },
      { time: "11:00", text: "Add the database table and the API, then the form on the screen." },
      { time: "16:30", text: "Demo it on a preview link, and fix what the team spots." },
    ],
    work: [
      "Plan a feature across the screen, the API, and the data",
      "Build both sides, and keep them in step",
      "Test the whole flow, the way a user moves through it",
      "Ship it, watch it, and improve it",
    ],
    tools: ["TypeScript", "React", "Node.js", "Prisma", "Vercel"],
    skills: ["typescript", "react", "nextjs", "nodejs", "databases", "testing"],
    levels: [
      "Fix small bugs on both the screen and the server",
      "Build a small feature end to end",
      "Own a full feature, from planning to release",
      "Shape how features are built, and mentor newer students",
    ],
    related: ["frontend-engineer", "backend-engineer", "ai-engineer"],
    featured: true,
  },
  {
    slug: "java-developer",
    name: "Java developer",
    family: "engineering",
    short: "Builds the large, reliable systems banks and enterprises run on.",
    headline: ["Build the systems", "big companies trust."],
    intro:
      "Java runs banks, insurers, airlines, and large online stores. Java developers build services that must work every time, for millions of people.",
    day: [
      { time: "09:00", text: "Stand-up across two time zones. You take the payment retry bug." },
      { time: "10:30", text: "Reproduce it in a test, and fix the retry logic in a Spring service." },
      { time: "15:00", text: "Pair with a senior engineer on the review, and merge before the release." },
    ],
    work: [
      "Build services with Spring Boot",
      "Write clean, typed, well-tested code in a large codebase",
      "Work with queues, databases, and other teams' services",
      "Follow strict reviews and release rules",
    ],
    tools: ["Java", "Spring Boot", "Maven", "PostgreSQL", "Kafka"],
    skills: ["sql", "databases", "testing", "debugging", "git", "code-review"],
    levels: [
      "Fix small bugs in an existing Java service",
      "Add an endpoint with tests in Spring Boot",
      "Own a service change, with its data and messages",
      "Improve reliability, and review others' work",
    ],
    related: ["backend-engineer", "qa-automation-engineer", "devops-engineer"],
  },
  {
    slug: "mobile-developer",
    name: "Mobile developer",
    family: "engineering",
    short: "Builds the apps people carry in their pocket.",
    headline: ["Build the apps people", "open every day."],
    intro:
      "Mobile developers build apps for iPhone and Android. Phones are slow at times and often offline, so the work needs extra care.",
    day: [
      { time: "09:30", text: "Stand-up. Users report that the app crashes on older phones." },
      { time: "11:00", text: "Find the crash in the reports, and fix it for both iPhone and Android." },
      { time: "16:00", text: "Send a test build to the team, and prepare the store release notes." },
    ],
    work: [
      "Build screens that feel native on both platforms",
      "Handle slow networks, offline use, and small screens",
      "Read crash reports, and fix the cause",
      "Release through the app stores, step by step",
    ],
    tools: ["React Native", "Swift", "Kotlin", "Expo", "Firebase"],
    skills: ["typescript", "react", "testing", "debugging", "git", "code-review"],
    levels: [
      "Fix small screen bugs in a live app",
      "Build a new screen with its states",
      "Own a feature, and send it through a store release",
      "Improve speed and stability across devices",
    ],
    related: ["frontend-engineer", "fullstack-engineer", "ui-ux-designer"],
  },
  {
    slug: "ai-engineer",
    name: "AI engineer",
    family: "data",
    short: "Builds product features with language models and data.",
    headline: ["Build AI features", "people can trust."],
    intro:
      "AI engineers turn language models into real product features. The hard part is not calling a model. It is making the answers right, safe, and measurable.",
    day: [
      { time: "09:30", text: "Stand-up. The support assistant gives wrong answers about refunds." },
      { time: "11:00", text: "Improve the prompt and the documents it searches, then measure the answers." },
      { time: "15:30", text: "Ship the change behind a flag, and watch the quality numbers." },
    ],
    work: [
      "Build features on top of language model APIs",
      "Give the model the right context from the product's data",
      "Measure answer quality with tests, not feelings",
      "Handle cost, speed, and wrong answers safely",
    ],
    tools: ["Python", "LLM APIs", "Vector search", "LangChain", "Evaluations"],
    skills: ["python", "ai-tools", "databases", "testing", "debugging", "writing"],
    levels: [
      "Improve prompts, and add test cases for them",
      "Build a small AI feature with its checks",
      "Own an AI feature, and measure its quality",
      "Make AI features cheaper, faster, and safer",
    ],
    related: ["data-engineer", "backend-engineer", "fullstack-engineer"],
    featured: true,
  },
  {
    slug: "data-engineer",
    name: "Data engineer",
    family: "data",
    short: "Moves and cleans data so the business can trust its numbers.",
    headline: ["Make the numbers", "everyone trusts."],
    intro:
      "Every company decides with data. Data engineers build the pipelines that collect, clean, and deliver it, so the numbers in every report are right.",
    day: [
      { time: "09:30", text: "Stand-up. A sales report shows numbers that look too high." },
      { time: "11:00", text: "Trace the duplicates to one pipeline step, and fix it with a test." },
      { time: "15:00", text: "Rerun the pipeline, and confirm the numbers with the finance team." },
    ],
    work: [
      "Build pipelines that load and clean data every day",
      "Write SQL that is correct, clear, and fast",
      "Test data, so broken numbers are caught early",
      "Work with analysts and business teams on what they need",
    ],
    tools: ["SQL", "Python", "dbt", "Airflow", "BigQuery"],
    skills: ["sql", "python", "databases", "testing", "debugging", "writing"],
    levels: [
      "Fix small data bugs, and add checks for them",
      "Build a new data model with tests",
      "Own a pipeline, from the source to the report",
      "Make pipelines faster and more reliable",
    ],
    related: ["ai-engineer", "backend-engineer", "devops-engineer"],
  },
  {
    slug: "devops-engineer",
    name: "DevOps and cloud engineer",
    family: "data",
    short: "Keeps the product building, shipping, and running.",
    headline: ["Keep the product", "shipping and running."],
    intro:
      "DevOps and cloud engineers build the roads every release travels on: builds, tests, servers, and alerts. When they do it well, teams ship every day without fear.",
    day: [
      { time: "09:30", text: "Stand-up. Builds have become slow, and the team waits for them." },
      { time: "11:00", text: "Cache the build steps in the pipeline, and cut the time in half." },
      { time: "15:00", text: "Write the infrastructure change as code, and review it with the team." },
    ],
    work: [
      "Build and speed up CI/CD pipelines",
      "Describe servers and services as code",
      "Set up logs, metrics, and alerts",
      "Keep secrets, access, and costs under control",
    ],
    tools: ["Docker", "GitHub Actions", "AWS", "Terraform", "Kubernetes"],
    skills: ["git", "nodejs", "debugging", "testing", "writing", "teamwork"],
    levels: [
      "Fix a broken build step, and explain the cause",
      "Add a new check to the pipeline",
      "Own a deployment, from the container to the alerts",
      "Make releases faster and safer for the whole team",
    ],
    related: ["backend-engineer", "data-engineer", "qa-automation-engineer"],
    featured: true,
  },
  {
    slug: "qa-automation-engineer",
    name: "QA automation engineer",
    family: "engineering",
    short: "Makes sure every release works before users see it.",
    headline: ["Catch the bugs", "before users do."],
    intro:
      "QA automation engineers write the tests that guard every release. They think about what can go wrong, and then they prove it does not.",
    day: [
      { time: "09:30", text: "Stand-up. A new sign-up flow is ready for testing." },
      { time: "11:00", text: "Write end-to-end tests for the happy path and the edge cases." },
      { time: "15:30", text: "Report a bug with clear steps, and confirm the fix the same day." },
    ],
    work: [
      "Write end-to-end tests for real user flows",
      "Find edge cases others miss",
      "Report bugs that are easy to reproduce and fix",
      "Keep the test suite fast and trusted",
    ],
    tools: ["Playwright", "Cypress", "TypeScript", "Postman", "Jira"],
    skills: ["testing", "typescript", "debugging", "writing", "git", "teamwork"],
    levels: [
      "Test a feature by hand, and write clear bug reports",
      "Automate the main flows with end-to-end tests",
      "Own the tests for a feature, from plan to release",
      "Make the whole suite faster and less flaky",
    ],
    related: ["frontend-engineer", "devops-engineer", "java-developer"],
  },
  {
    slug: "ui-ux-designer",
    name: "UI and UX designer",
    family: "design",
    short: "Designs products that are clear, useful, and pleasant.",
    headline: ["Design products", "people understand."],
    intro:
      "UI and UX designers decide how a product works and how it looks. They watch real people use it, then make it simpler, step by step.",
    day: [
      { time: "09:30", text: "Stand-up. Users drop off on the second step of onboarding." },
      { time: "11:00", text: "Watch three user sessions, and sketch a simpler flow in Figma." },
      { time: "15:00", text: "Test the prototype with two users, and hand it over to engineers." },
    ],
    work: [
      "Turn a problem into flows, wireframes, and screens",
      "Test designs with real users",
      "Build and use a design system",
      "Hand off designs engineers can build without guessing",
    ],
    tools: ["Figma", "FigJam", "Maze", "Design systems", "Accessibility"],
    skills: ["teamwork", "writing", "english", "ai-tools", "code-review", "interviews"],
    levels: [
      "Polish small screens in an existing design system",
      "Design a full flow, and test it with users",
      "Own the design of a feature, through the build",
      "Improve the design system, and review others' work",
    ],
    related: ["product-designer", "frontend-engineer", "graphic-designer"],
    featured: true,
  },
  {
    slug: "graphic-designer",
    name: "Graphic designer",
    family: "design",
    short: "Creates the visuals that make a brand recognizable.",
    headline: ["Make a brand", "people remember."],
    intro:
      "Graphic designers create the look of a brand: logos, launch visuals, social posts, and illustrations. Good work makes a product easy to recognize at a glance.",
    day: [
      { time: "09:30", text: "Brief with the marketing team about a new product launch." },
      { time: "11:00", text: "Design the launch visuals in the brand style, for web and social media." },
      { time: "16:00", text: "Present two directions, take feedback, and prepare the final files." },
    ],
    work: [
      "Design visuals that follow the brand guide",
      "Prepare files for the web, social media, and print",
      "Present ideas, and explain the choices",
      "Take feedback calmly, and improve quickly",
    ],
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Brand guides"],
    skills: ["teamwork", "writing", "english", "ai-tools", "interviews", "code-review"],
    levels: [
      "Make small visuals in an existing brand style",
      "Design a full set of visuals for one launch",
      "Own the visuals of a campaign",
      "Shape the brand guide, and review others' work",
    ],
    related: ["ui-ux-designer", "product-designer", "frontend-engineer"],
  },
  {
    slug: "product-designer",
    name: "Product designer",
    family: "design",
    short: "Shapes what gets built, from the problem to the shipped screen.",
    headline: ["Shape what gets built,", "and why."],
    intro:
      "Product designers start before the screens. They study the problem, the users, and the numbers, then design the solution with the whole team.",
    day: [
      { time: "09:30", text: "Review last week's numbers with the product manager." },
      { time: "11:00", text: "Map the problem, and design two solutions with clear trade-offs." },
      { time: "15:30", text: "Work with engineers on the details while they build it." },
    ],
    work: [
      "Understand the problem before drawing screens",
      "Compare solutions, and explain the trade-offs",
      "Use numbers and research to decide",
      "Work closely with engineers until it ships",
    ],
    tools: ["Figma", "User research", "Analytics", "Prototyping", "Product thinking"],
    skills: ["teamwork", "writing", "english", "sql", "ai-tools", "interviews"],
    levels: [
      "Improve a small flow, and explain why",
      "Design a feature from the problem to the prototype",
      "Own a feature's design, and measure the result",
      "Lead design decisions across the product",
    ],
    related: ["ui-ux-designer", "graphic-designer", "fullstack-engineer"],
  },
];

export const findRole = (slug: string) => ROLES.find((role) => role.slug === slug);
export const familyOf = (role: Role) => ROLE_FAMILIES.find((family) => family.id === role.family) ?? ROLE_FAMILIES[0];
