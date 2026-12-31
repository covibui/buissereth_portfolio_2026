import Link from "next/link";
import type { ContentEntry, PostFrontmatter } from "@/lib/types";
import styles from "./CaseArchiveRow.module.css";

export default function CaseArchiveRow({ post }: { post: ContentEntry<PostFrontmatter> }) {
  const { slug, frontmatter } = post;

  return (
    <Link href={`/work/${slug}`} className={styles.row}>
      <span className={`text-data ${styles.meta}`}>{String(frontmatter.order).padStart(2, "0")}</span>
      <span className={`text-subhead ${styles.title}`}>{frontmatter.title}</span>
      <span className={`text-data ${styles.meta}`}>{frontmatter.disciplines[0]}</span>
    </Link>
  );
}
