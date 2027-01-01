import { contentPath, readAllContentFiles } from "./content";
import { isProjectFrontmatter } from "./validators";
import type { ContentEntry, ProjectFrontmatter } from "./types";

const PROJECTS_DIR = contentPath("personal-projects");

/** The personal projects, sorted by `order`. Their pages live in components/*Case. */
export function getAllProjects(): ContentEntry<ProjectFrontmatter>[] {
  return readAllContentFiles(PROJECTS_DIR, isProjectFrontmatter, "personal project").sort(
    (a, b) => a.frontmatter.order - b.frontmatter.order,
  );
}
