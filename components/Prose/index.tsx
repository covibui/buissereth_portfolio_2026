import classNames from "classnames";
import styles from "./Prose.module.css";

/**
 * Renders a pre-rendered HTML string (produced by lib/markdown.ts'
 * markdownToHtml, itself fed by remark/rehype) with the site's editorial
 * typographic styles. Content is always author-supplied Markdown from
 * content/, never user input, so no client-side sanitization pass is run.
 */
export interface ProseProps {
  html: string;
  /** "case" hangs each h2 in a left column beside its copy. Defaults to "plain". */
  layout?: "plain" | "case";
  className?: string;
}

export default function Prose({ html, layout = "plain", className }: ProseProps) {
  const classes = classNames(styles.prose, layout === "case" && styles.case, className);
  return <div className={classes} dangerouslySetInnerHTML={{ __html: html }} />;
}
