import { contentPath, readAllContentFiles } from "./content";
import { isPostFrontmatter } from "./validators";
import type { ContentEntry, PostFrontmatter } from "./types";

const POSTS_DIR = contentPath("posts");

/** The nine case studies, sorted by `order`. Their pages live in components/*Case. */
export function getAllPosts(): ContentEntry<PostFrontmatter>[] {
  return readAllContentFiles(POSTS_DIR, isPostFrontmatter, "post").sort(
    (a, b) => a.frontmatter.order - b.frontmatter.order,
  );
}
