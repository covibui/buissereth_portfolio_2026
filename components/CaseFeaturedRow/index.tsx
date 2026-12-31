import Link from "next/link";
import classNames from "classnames";
import ArrowLink from "@/components/ArrowLink";
import CaseDiagram, { hasDiagram } from "@/components/CaseDiagram";
import type { ContentEntry, PostFrontmatter } from "@/lib/types";
import styles from "./CaseFeaturedRow.module.css";

export default function CaseFeaturedRow({
  post,
  reversed,
}: {
  post: ContentEntry<PostFrontmatter>;
  reversed: boolean;
}) {
  const { slug, frontmatter } = post;

  // The whole row is one link to the case. Everything inside is therefore plain
  // markup rather than nested anchors: the summary is plain frontmatter text,
  // so there's no rendered markdown here that could contain a link of its own.
  return (
    <Link href={`/work/${slug}`} className={classNames(styles.row, reversed && styles.reversed)}>
      <div className={styles.visual}>
        {frontmatter.cover ? (
          <img src={frontmatter.cover} alt={frontmatter.coverAlt ?? ""} className={styles.image} loading="lazy" />
        ) : (
          hasDiagram(slug) && <CaseDiagram slug={slug} decorative />
        )}
      </div>
      <div className={styles.content}>
        <p className={`text-data ${styles.index}`}>
          {String(frontmatter.order).padStart(2, "0")} / {frontmatter.disciplines[0]}
        </p>
        <h3 className={`text-display text-headline ${styles.title}`}>{frontmatter.title}</h3>
        <p className={`text-body ${styles.summary}`}>{frontmatter.summary}</p>
        <ArrowLink>Read the case</ArrowLink>
      </div>
    </Link>
  );
}
