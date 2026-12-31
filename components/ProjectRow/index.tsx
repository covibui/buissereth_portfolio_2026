import Link from "next/link";
import classNames from "classnames";
import ArrowLink from "@/components/ArrowLink";
import CaseDiagram, { hasDiagram } from "@/components/CaseDiagram";
import Tag from "./Tag";
import type { ContentEntry, ProjectFrontmatter } from "@/lib/types";
import styles from "./ProjectRow.module.css";

export default function ProjectRow({
  project,
  reversed,
}: {
  project: ContentEntry<ProjectFrontmatter> & { html: string };
  reversed: boolean;
}) {
  const { slug, frontmatter, html } = project;
  const href = frontmatter.caseHref;

  // Real art first, then a diagram. With neither, the row runs as type alone
  // rather than borrowing an unrelated picture.
  const visual = frontmatter.image ? (
    <img src={frontmatter.image} alt="" className={styles.image} loading="lazy" />
  ) : hasDiagram(slug) ? (
    <CaseDiagram slug={slug} decorative />
  ) : null;

  // The visual and title link only when the project has a case page. They're
  // separate anchors rather than one wrapping the card because the description
  // is rendered markdown and may contain its own links; nesting those inside an
  // outer <a> would be invalid.
  return (
    <article className={classNames(styles.project, reversed && styles.reversed, !visual && styles.typeOnly)}>
      {visual &&
        (href ? (
          <Link href={href} className={styles.visual} aria-hidden="true" tabIndex={-1}>
            {visual}
          </Link>
        ) : (
          <div className={styles.visual}>{visual}</div>
        ))}
      <div className={styles.heading}>
        <p className={`text-data ${styles.index}`}>
          {String(frontmatter.order).padStart(2, "0")} / {frontmatter.category}
        </p>
        <h2 className={`text-display text-headline ${styles.title}`}>
          {href ? (
            <Link href={href} className={styles.titleLink}>
              {frontmatter.title}
            </Link>
          ) : (
            frontmatter.title
          )}
        </h2>
      </div>
      <div className={styles.content}>
        <div className={styles.desc} dangerouslySetInnerHTML={{ __html: html }} />
        <div className={styles.tags}>
          {frontmatter.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
        {href && <ArrowLink href={href}>Read the case</ArrowLink>}
      </div>
    </article>
  );
}
