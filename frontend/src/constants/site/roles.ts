/**
 * The roles a student can train for. `day` is a normal working day in the
 * role, shown in the role tabs on the Learn page. `featured` roles appear in
 * those tabs. Every role is listed on /learn/roles.
 */
export interface Role {
  slug: string;
  name: string;
  short: string;
  day: { time: string; text: string }[];
  tools: string[];
  featured?: boolean;
}

export const ROLES: Role[] = [
  {
    slug: "frontend-engineer",
    name: "Frontend engineer",
    short: "Builds the screens people click, tap, and read.",
    day: [
      { time: "09:30", text: "Stand-up with the team. You share yesterday's progress on the checkout page." },
      { time: "11:00", text: "Build the new payment form in React, with loading and error states." },
      { time: "16:00", text: "Open a pull request with screenshots, and answer the review comments." },
    ],
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Figma"],
    featured: true,
  },
  {
    slug: "backend-engineer",
    name: "Backend engineer",
    short: "Builds the servers, APIs, and data behind every screen.",
    day: [
      { time: "09:30", text: "Stand-up. You pick up the ticket to speed up the orders API." },
      { time: "11:00", text: "Find the slow query, add an index, and prove it with a test." },
      { time: "15:30", text: "Watch the release go out, and check the logs and alerts after it." },
    ],
    tools: ["Node.js", "NestJS", "PostgreSQL", "Docker", "Redis"],
    featured: true,
  },
  {
    slug: "fullstack-engineer",
    name: "Full-stack engineer",
    short: "Builds a feature from the button to the database.",
    day: [
      { time: "09:30", text: "Plan the discount code feature with the designer and the product manager." },
      { time: "11:00", text: "Add the database table and the API, then the form on the screen." },
      { time: "16:30", text: "Demo it on a preview link, and fix what the team spots." },
    ],
    tools: ["TypeScript", "React", "Node.js", "Prisma", "Vercel"],
    featured: true,
  },
  {
    slug: "java-developer",
    name: "Java developer",
    short: "Builds the large, reliable systems banks and enterprises run on.",
    day: [
      { time: "09:00", text: "Stand-up across two time zones. You take the payment retry bug." },
      { time: "10:30", text: "Reproduce it in a test, and fix the retry logic in a Spring service." },
      { time: "15:00", text: "Pair with a senior engineer on the review, and merge before the release." },
    ],
    tools: ["Java", "Spring Boot", "Maven", "PostgreSQL", "Kafka"],
  },
  {
    slug: "mobile-developer",
    name: "Mobile developer",
    short: "Builds the apps people carry in their pocket.",
    day: [
      { time: "09:30", text: "Stand-up. Users report that the app crashes on older phones." },
      { time: "11:00", text: "Find the crash in the reports, and fix it for both iPhone and Android." },
      { time: "16:00", text: "Send a test build to the team, and prepare the store release notes." },
    ],
    tools: ["React Native", "Swift", "Kotlin", "Expo", "Firebase"],
  },
  {
    slug: "ai-engineer",
    name: "AI engineer",
    short: "Builds product features with language models and data.",
    day: [
      { time: "09:30", text: "Stand-up. The support assistant gives wrong answers about refunds." },
      { time: "11:00", text: "Improve the prompt and the documents it searches, then measure the answers." },
      { time: "15:30", text: "Ship the change behind a flag, and watch the quality numbers." },
    ],
    tools: ["Python", "LLM APIs", "Vector search", "LangChain", "Evaluations"],
    featured: true,
  },
  {
    slug: "data-engineer",
    name: "Data engineer",
    short: "Moves and cleans data so the business can trust its numbers.",
    day: [
      { time: "09:30", text: "Stand-up. A sales report shows numbers that look too high." },
      { time: "11:00", text: "Trace the duplicates to one pipeline step, and fix it with a test." },
      { time: "15:00", text: "Rerun the pipeline, and confirm the numbers with the finance team." },
    ],
    tools: ["SQL", "Python", "dbt", "Airflow", "BigQuery"],
  },
  {
    slug: "devops-engineer",
    name: "DevOps and cloud engineer",
    short: "Keeps the product building, shipping, and running.",
    day: [
      { time: "09:30", text: "Stand-up. Builds have become slow, and the team waits for them." },
      { time: "11:00", text: "Cache the build steps in the pipeline, and cut the time in half." },
      { time: "15:00", text: "Write the infrastructure change as code, and review it with the team." },
    ],
    tools: ["Docker", "GitHub Actions", "AWS", "Terraform", "Kubernetes"],
    featured: true,
  },
  {
    slug: "qa-automation-engineer",
    name: "QA automation engineer",
    short: "Makes sure every release works before users see it.",
    day: [
      { time: "09:30", text: "Stand-up. A new sign-up flow is ready for testing." },
      { time: "11:00", text: "Write end-to-end tests for the happy path and the edge cases." },
      { time: "15:30", text: "Report a bug with clear steps, and confirm the fix the same day." },
    ],
    tools: ["Playwright", "Cypress", "TypeScript", "Postman", "Jira"],
  },
  {
    slug: "ui-ux-designer",
    name: "UI and UX designer",
    short: "Designs products that are clear, useful, and pleasant.",
    day: [
      { time: "09:30", text: "Stand-up. Users drop off on the second step of onboarding." },
      { time: "11:00", text: "Watch three user sessions, and sketch a simpler flow in Figma." },
      { time: "15:00", text: "Test the prototype with two users, and hand it over to engineers." },
    ],
    tools: ["Figma", "FigJam", "Maze", "Design systems", "Accessibility"],
    featured: true,
  },
  {
    slug: "graphic-designer",
    name: "Graphic designer",
    short: "Creates the visuals that make a brand recognizable.",
    day: [
      { time: "09:30", text: "Brief with the marketing team about a new product launch." },
      { time: "11:00", text: "Design the launch visuals in the brand style, for web and social media." },
      { time: "16:00", text: "Present two directions, take feedback, and prepare the final files." },
    ],
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Brand guides"],
  },
  {
    slug: "product-designer",
    name: "Product designer",
    short: "Shapes what gets built, from the problem to the shipped screen.",
    day: [
      { time: "09:30", text: "Review last week's numbers with the product manager." },
      { time: "11:00", text: "Map the problem, and design two solutions with clear trade-offs." },
      { time: "15:30", text: "Work with engineers on the details while they build it." },
    ],
    tools: ["Figma", "User research", "Analytics", "Prototyping", "Product thinking"],
  },
];
