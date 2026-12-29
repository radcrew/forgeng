import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  ALL_SKILLS,
  FOOTER_COLUMNS,
  HUNT_STAGES,
  LEARN_TRACKS,
  LEGAL_LINKS,
  MAIN_NAV,
  ROLE_FAMILIES,
  ROLES,
  SKILL_DETAILS,
} from "@constants/site";

const APP = join(__dirname, "../../src/app");

/** Every static page path in the app, with route groups such as (site) left out. */
function pagePaths(folder = APP, path = ""): string[] {
  return readdirSync(folder).flatMap((name) => {
    const full = join(folder, name);
    if (!statSync(full).isDirectory()) return name === "page.tsx" ? [path || "/"] : [];
    if (name.startsWith("[")) return [];
    return pagePaths(full, name.startsWith("(") ? path : `${path}/${name}`);
  });
}

const PAGES = new Set(pagePaths());
const SKILL_SLUGS = new Set(ALL_SKILLS.map(({ skill }) => skill.slug));
const ROLE_SLUGS = new Set(ROLES.map((role) => role.slug));

/** True when an internal link leads to a page that exists. */
function linkWorks(href: string) {
  const path = href.split("#")[0] ?? "";
  const skill = /^\/learn\/skills\/([^/]+)$/.exec(path);
  if (skill) return SKILL_SLUGS.has(skill[1] ?? "");
  const role = /^\/learn\/roles\/([^/]+)$/.exec(path);
  if (role) return ROLE_SLUGS.has(role[1] ?? "");
  return PAGES.has(path);
}

const unique = (values: string[]) => new Set(values).size === values.length;

describe("site content", () => {
  it("gives every skill a unique slug and its own detail page content", () => {
    expect(unique(ALL_SKILLS.map(({ skill }) => skill.slug))).toBe(true);
    for (const { skill } of ALL_SKILLS) expect(SKILL_DETAILS[skill.slug], skill.slug).toBeDefined();
  });

  it("has no skill details for skills that do not exist", () => {
    for (const slug of Object.keys(SKILL_DETAILS)) expect(SKILL_SLUGS.has(slug), slug).toBe(true);
  });

  it("links every role to real skills, real related roles, and a real family", () => {
    expect(unique(ROLES.map((role) => role.slug))).toBe(true);
    const families = new Set(ROLE_FAMILIES.map((family) => family.id));
    for (const role of ROLES) {
      expect(families.has(role.family), role.slug).toBe(true);
      for (const skill of role.skills) expect(SKILL_SLUGS.has(skill), `${role.slug} skill ${skill}`).toBe(true);
      for (const related of role.related) {
        expect(ROLE_SLUGS.has(related), `${role.slug} related ${related}`).toBe(true);
        expect(related).not.toBe(role.slug);
      }
    }
  });

  it("points every header, menu, and footer link at a page that exists", () => {
    const links = [
      ...MAIN_NAV.map((item) => item.href),
      ...LEARN_TRACKS.map((track) => track.href),
      ...FOOTER_COLUMNS.flatMap((column) => column.links.map((link) => link.href)),
      ...LEGAL_LINKS.map((link) => link.href),
      ...MAIN_NAV.flatMap((item) => item.menuLinks ?? []).map((link) => link.href),
    ].filter((href) => href.startsWith("/"));
    for (const href of links) expect(linkWorks(href), href).toBe(true);
  });

  it("gives every job hunt stage an anchor on the page", () => {
    const folder = join(__dirname, "../../src/components/site/sections/job-hunting");
    const source = readdirSync(folder)
      .map((file) => readFileSync(join(folder, file), "utf8"))
      .join("\n");
    for (const stage of HUNT_STAGES) {
      expect(stage.target).toMatch(/^#[a-z-]+$/);
      expect(source, stage.target).toContain(`id="${stage.target.slice(1)}"`);
    }
  });
});
