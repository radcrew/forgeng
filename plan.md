# Website plan: "We pay you to become an engineer"

## Core idea

Forgeng finds graduates with potential and drive but no experience and no money.
We pay them while they learn, and we train them on real work until they are job-ready.
When they get jobs, they give back so the next person can be forged.

Every page must make three things clear:

- It is free, and we pay selected students.
- No experience is needed, but selection is strict.
- Anyone can help: donate, mentor, hire, or sponsor.

## Starting point

- Every branch starts from `main`. The `demo/website-mockup` branch is only a draft and is not reused.
- Before starting, the uncommitted mockup work is committed or stashed, so it does not leak into new branches.
- The new site is built from scratch in its own folders: `app/(site)/`, `components/site/`, and `constants/site/`.
- The old landing page on `main` stays until branch 10 removes it.

## Design direction

These ideas come from the reference sites:

| Idea | Taken from |
|---|---|
| A big centered headline, with the second line in italic serif ("They're *forged.*") | revspire.io |
| A large diagram that shows the journey step by step, with the outcome of each step | revspire.io |
| A floating, rounded menu bar and a warm light background | makeshapes.com |
| Large photos and videos with rounded corners, a moving logo strip, and big quotes | makeshapes.com |
| A strip of big numbers over a photo, and cards that scroll sideways | onmighty.com |
| Full-width photo cards for each program or subject | qwasar.io |
| One key word highlighted inside a colored pill, and numbered steps in colored panels | collabwork.com |

## Rules for all branches

- Use real photos only. No generated illustrations or mixed art styles on the public site.
- Until we have photos of our own students, use licensed stock photos, for example from Unsplash, with credits listed in one file.
- Each kind of content lives on one page only. The home page shows short previews that link to it.
- Every subject, level, guide, and story has its own URL.
- Every section must work well on phones (from 320px wide), tablets, laptops, and wide screens.
- Respect reduced motion. Every animation must have a still version.
- All names and numbers are samples until real ones exist, and they are clearly marked as samples.
- Check `node_modules/next/dist/docs/` before writing routes. Next.js 16 differs from older versions.
- Done means `pnpm --filter @forgeng/frontend lint` and `pnpm --filter @forgeng/frontend build` pass.

## Branches

Each branch builds on the one before it, so they can be checked one at a time.

### 1. `feat/site-design-system`

- `feat: add colors, fonts, spacing, and type sizes for the new site`
- `feat: add buttons, badges, cards, and section containers`
- `feat: add a photo frame, a logo strip, and a sideways card scroller`
- `feat: add the first set of licensed photos with credits`
- `feat: add a preview page that shows every building block`

### 2. `feat/site-layout`

- `feat: add the shared layout for public pages`
- `feat: add a floating header with Learn, Program, Guides, Stories, Support us, and FAQ`
- `feat: add Apply and Support us buttons to the header`
- `feat: add a phone menu`
- `feat: add the footer with About, Contact, social links, and legal links`
- `feat: add empty pages for every menu tab`

### 3. `feat/home-page`

- `feat: add the hero that says we pay graduates to become engineers`
- `feat: explain the problem: no money, no experience, and no way in`
- `feat: show the journey from applying to getting hired as a step diagram`
- `feat: show achievements as big numbers over a photo`
- `feat: show top students in a sideways card scroller`
- `feat: show mentors, supporters, and investors`
- `feat: add a "How you can help" section`
- `feat: add a final call to action for students and supporters`

### 4. `feat/learn-subjects`

- `feat: add the subject list`, for example AI, React, programming languages, Git, English and communication, and interview skills
- `feat: add the Learn page with photo cards grouped by category`
- `feat: add a page for each subject at /learn/[subject]`

### 5. `feat/program-journey`

- `feat: add the cohort levels and steps`
- `feat: rebuild the Program page as a step-by-step journey`
- `feat: add a page for each level at /program/[level]`, with real examples and photos
- `feat: explain the stipend and the rules for keeping it`

### 6. `feat/guides`

- `feat: add the Guides page`
- `feat: add guides for applying, preparing, and how selection works`
- `feat: add a page for each guide at /guides/[guide]`

### 7. `feat/stories`

- `feat: add the Stories page for donors, with before and after results`
- `feat: add a page for each graduate story at /stories/[student]`
- `feat: show where graduates now work`

### 8. `feat/support-us`

- `feat: add the Support us page with four ways to help`
- `feat: show what each donation pays for`
- `feat: list current supporters and investors`
- `feat: add a contact form for people who want to help`

Real donation payments are not in this plan. They need a payment provider, and that is a separate decision.

### 9. `feat/about-faq-contact`

- `feat: add the About page with the mission and the team`
- `feat: add the FAQ page grouped by students and supporters`
- `feat: add the Contact page`

### 10. `chore/remove-old-landing`

- `chore: remove the old landing components and their data`

Branch 3 already moved the home route to the new site, so it could be tested.

The illustrations in `public/assets/illustrations/` stay, because the logged-in app uses some of them.

### 11. `feat/site-polish`

- `feat: add page titles and descriptions for search engines and link previews`
- `fix: check the layout on phones, tablets, and wide screens`
- `fix: check keyboard use, color contrast, and reduced motion`
- `perf: check image sizes and page load speed`

## Open decisions

- The real subject list, and which subjects come first.
- How many levels the program has, and the stipend amount for each.
- Whether supporters and investors may be named on the site.
- When we will have real photos of our own students and mentors.
- Which payment provider to use for donations, if any.
