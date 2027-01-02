import type { ReactNode } from "react";
import classNames from "classnames";
import styles from "./Figure.module.css";

export interface FigureProps {
  /** States the finding, not the file: "One project in sixteen is red." */
  caption?: ReactNode;
  /** Image source. Omit it and pass children to frame a diagram or a crop. */
  src?: string;
  alt?: string;
  children?: ReactNode;
  className?: string;
}

export default function Figure({ caption, src, alt = "", children, className }: FigureProps) {
  return (
    <figure className={classNames(styles.figure, className)}>
      {src ? <img src={src} alt={alt} loading="lazy" decoding="async" className={styles.image} /> : children}
      {caption && <figcaption className={`text-data ${styles.caption}`}>{caption}</figcaption>}
    </figure>
  );
}
