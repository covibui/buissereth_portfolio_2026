import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import cx from "classnames";
import ArrowLink from "@/components/ArrowLink";
import styles from "./Case.module.css";

/* The shared parts of every case page. A page is a run of <Band>s. Inside a band,
   a <Row> is the 12-column grid and <Col> says where a block starts and how far it
   runs. At 900px and below every block takes the full width, in reading order. */

export type Tone = "paper" | "sand" | "tan" | "stone" | "ink" | "slate" | "olive" | "linen";

export interface BandProps {
  /** The section's Pagio title. Leave it out when the band is a statement or a picture. */
  title?: ReactNode;
  /** "small" is the size cases 04 to 09 use. */
  size?: "large" | "small";
  tone?: Tone;
  /** Drops the padding under, over, or on both ends, for a picture that bleeds. */
  flush?: "top" | "bottom" | "both";
  className?: string;
  children?: ReactNode;
}

export function Band({ title, size = "large", tone = "paper", flush, className, children }: BandProps) {
  return (
    <section
      className={cx(
        styles.band,
        styles[tone],
        (flush === "top" || flush === "both") && styles.flushTop,
        (flush === "bottom" || flush === "both") && styles.flushBottom,
        className,
      )}
    >
      <div className={styles.inner}>
        {title && <h2 className={cx("text-display", styles.title, size === "small" && styles.titleSmall)}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function Row({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx(styles.row, className)}>{children}</div>;
}

export interface ColProps {
  /** First column, 1 to 12. */
  at: number;
  span: number;
  className?: string;
  children?: ReactNode;
}

export function Col({ at, span, className, children }: ColProps) {
  return (
    <div className={cx(styles.col, className)} style={{ "--at": at, "--span": span } as CSSProperties}>
      {children}
    </div>
  );
}

export interface OpeningProps {
  /** The small line over the title: number, kind, year. */
  meta: string;
  /** One entry per line of the title. */
  title: ReactNode[];
  size?: "large" | "small";
  tone?: Tone;
  back: { label: string; href: string };
  className?: string;
  children?: ReactNode;
}

export function Opening({ meta, title, size = "large", tone = "paper", back, className, children }: OpeningProps) {
  return (
    <header className={cx(styles.band, styles.opening, styles[tone], className)}>
      <div className={styles.inner}>
        <div className={styles.openingTop}>
          <ArrowLink href={back.href} direction="back">
            {back.label}
          </ArrowLink>
          <p className={cx("text-data", styles.quiet)}>{meta}</p>
        </div>
        <h1 className={cx("text-display", size === "large" ? styles.hero : styles.heroSmall)}>
          {title.map((line, index) => (
            <span key={index} className={styles.line}>
              {line}{" "}
            </span>
          ))}
        </h1>
        {children}
      </div>
    </header>
  );
}

/** A light Newsreader sentence at headline size. */
export function Statement({ as: Tag = "p", className, children }: { as?: "p" | "h2" | "h3" | "blockquote"; className?: string; children: ReactNode }) {
  return <Tag className={cx(styles.statement, className)}>{children}</Tag>;
}

/** The step between a statement and body text. */
export function Intro({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cx(styles.intro, className)}>{children}</p>;
}

/** Paragraphs of body text with the right gap between them. */
export function Copy({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("text-body", styles.copy, className)}>{children}</div>;
}

export function Facts({ items }: { items: { name: string; value: string }[] }) {
  return (
    <dl className={styles.facts}>
      {items.map((item) => (
        <div key={item.name}>
          <dt className={cx("text-data", styles.quiet)}>{item.name}</dt>
          <dd className="text-subhead">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** One decision, told the same way each time. The reason is the loudest of the three. */
export function Trio({ did, why, gave }: { did: ReactNode; why: ReactNode; gave: ReactNode }) {
  return (
    <Row className={styles.trio}>
      <Col at={1} span={3}>
        <h3 className={cx("text-data", styles.quiet)}>What I did</h3>
        <div className={cx("text-body", styles.copy)}>{did}</div>
      </Col>
      <Col at={5} span={5}>
        <h3 className={cx("text-data", styles.quiet)}>Why</h3>
        <div className={cx(styles.intro, styles.copy)}>{why}</div>
      </Col>
      <Col at={10} span={3}>
        <h3 className={cx("text-data", styles.quiet)}>What it gave up</h3>
        <div className={cx("text-body", styles.copy)}>{gave}</div>
      </Col>
    </Row>
  );
}

export interface TableProps {
  head: string[];
  rows: ReactNode[][];
  /** Names the table for screen readers. */
  label: string;
  /** Column widths as a CSS grid template. */
  columns: string;
}

/** Ruled rows. On a phone each row stacks and its cells carry their column name. */
export function Table({ head, rows, label, columns }: TableProps) {
  return (
    <table role="table" className={styles.table} aria-label={label} style={{ "--columns": columns } as CSSProperties}>
      <thead role="rowgroup">
        <tr role="row">
          {head.map((name) => (
            <th key={name} role="columnheader" scope="col" className={cx("text-data", styles.quiet)}>
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row, index) => (
          <tr key={index} role="row">
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} role="cell" data-name={head[cellIndex]} className={cellIndex === 0 ? "text-subhead" : "text-body"}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A picture with numbered pins. x and y are percentages of the picture. */
export function Pinned({ src, alt, width, height, pins, className }: { src: string; alt: string; width: number; height: number; pins: { n: number; x: number; y: number }[]; className?: string }) {
  return (
    <div className={cx(styles.pinned, className)}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      {pins.map((pin) => (
        <Pin key={pin.n} n={pin.n} style={{ left: `${pin.x}%`, top: `${pin.y}%` }} />
      ))}
    </div>
  );
}

export function Pin({ n, style }: { n: number; style?: CSSProperties }) {
  return (
    <span className={cx("text-data", styles.pin)} style={style} aria-hidden="true">
      {n}
    </span>
  );
}

/** The notes that go with a pinned picture. */
export function Notes({ items, start = 1 }: { items: { title: string; text: string }[]; start?: number }) {
  return (
    <ol className={styles.notes} start={start}>
      {items.map((item, index) => (
        <li key={item.title}>
          <Pin n={start + index} />
          <h3 className="text-subhead">{item.title}</h3>
          <p className="text-body">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export interface NextCaseProps {
  title: string;
  href: string;
  count: string;
  label?: string;
  action?: string;
}

export function NextCase({ title, href, count, label = "Next case", action = "Open the case" }: NextCaseProps) {
  return (
    <nav className={cx(styles.band, styles.paper, styles.next)} aria-label={label}>
      <Link href={href} className={styles.inner}>
        <span className={cx("text-data", styles.quiet)}>{label}</span>
        <span className={cx("text-display", styles.nextTitle)}>{title}</span>
        <span className={styles.nextFoot}>
          <ArrowLink>{action}</ArrowLink>
          <span className={cx("text-data", styles.quiet)}>{count}</span>
        </span>
      </Link>
    </nav>
  );
}

export { styles as kit };
