import type { ReactNode } from "react";
import Link from "next/link";
import classNames from "classnames";
import styles from "./ArrowLink.module.css";

export interface ArrowLinkProps {
  children: ReactNode;
  /** Omit when a parent already is the link (a whole-row link); it then renders a span. */
  href?: string;
  /** "back" puts the arrow first and drops the underline. Defaults to "forward". */
  direction?: "forward" | "back";
  className?: string;
}

export default function ArrowLink({ children, href, direction = "forward", className }: ArrowLinkProps) {
  const back = direction === "back";
  const classes = classNames("text-label", styles.link, back && styles.back, className);
  const content = back ? <>&larr; {children}</> : <>{children} &rarr;</>;

  return href ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <span className={classes}>{content}</span>
  );
}
