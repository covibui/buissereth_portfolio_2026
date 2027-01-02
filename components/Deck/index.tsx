import type { CSSProperties, ReactNode } from "react";
import classNames from "classnames";
import imageSizes from "@/lib/deckImages.json";
import DeckMotion from "./DeckMotion";
import styles from "./Deck.module.css";

/** A page made of viewport slides. Children are <Slide>s. */
export default function Deck({ children }: { children: ReactNode }) {
  return (
    <div data-deck className={styles.deck}>
      {children}
      <DeckMotion />
    </div>
  );
}

export interface SlideProps {
  id: string;
  /** Names the slide for screen readers. */
  label: string;
  ground?: "paper" | "ink";
  /**
   * How the site header sits on this slide: "ink" or "paper" is the color of its
   * type with no bar behind it; "solid" gives it a paper bar, for slides where a
   * painting runs under half of it. "clear" is "ink" that stays bare on a phone,
   * where the header otherwise takes the color of its slide.
   */
  header?: "ink" | "paper" | "solid" | "clear";
  className?: string;
  children: ReactNode;
}

/** One screen. On desktop its children are placed with <At>; on a phone they stack. */
export function Slide({ id, label, ground = "paper", header, className, children }: SlideProps) {
  return (
    <section
      id={id}
      aria-label={label}
      data-slide
      data-stage
      data-header={header ?? (ground === "ink" ? "paper" : "ink")}
      className={classNames(styles.slide, ground === "ink" && styles.ink, className)}
    >
      {children}
    </section>
  );
}

/** Two cases share a desktop slide and become two screens on a phone. */
export function Half({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div data-stage className={classNames(styles.half, className)}>
      {children}
    </div>
  );
}

export interface AtProps {
  /** Position and size in the 1440 x 1024 design frame. */
  x: number;
  y: number;
  w?: number;
  h?: number;
  /**
   * "frame" (default) stretches x and w with the window. "art" keeps the design's
   * proportions, for anything that must not distort, such as circles and letters.
   */
  fit?: "frame" | "art";
  /** Entrance when the slide arrives. */
  enter?: "rise" | "fade" | "pop" | "wipe" | "unroll";
  /** Entrance delay in milliseconds. */
  delay?: number;
  /** Use "span" inside a heading or paragraph, where a div is invalid HTML. */
  as?: "div" | "span";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  "aria-hidden"?: boolean;
  /** Tells the header query that this box is a ground of its own. */
  "data-ground"?: "ink" | "paper";
}

export function At({ x, y, w, h, fit = "frame", enter, delay, as: Tag = "div", className, style, children, ...rest }: AtProps) {
  const vars = {
    "--x": x,
    "--y": y,
    "--w": w,
    "--h": h,
    "--delay": delay === undefined ? undefined : `${delay}ms`,
    ...style,
  } as CSSProperties;
  return (
    <Tag
      className={classNames(
        styles.at,
        fit === "art" && styles.art,
        w !== undefined && styles.hasW,
        h !== undefined && styles.hasH,
        enter && styles[enter],
        className,
      )}
      style={vars}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** The orange editor frame: "this is the part being worked on". */
export function SelectionBox({ tag, tone = "accent", className }: { tag?: string; tone?: "accent" | "ink"; className?: string }) {
  return (
    <span className={classNames(styles.selection, tone === "ink" && styles.selectionInk, className)} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      {tag && <b className="text-label">{tag}</b>}
    </span>
  );
}

/** An orange line that draws itself, start to end, when its slide arrives. */
export function Thread({ d, viewBox, seconds = 1.6, delay = 300, className }: { d: string; viewBox: string; seconds?: number; delay?: number; className?: string }) {
  return (
    <svg className={classNames(styles.thread, className)} viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} pathLength={1} style={{ "--draw": `${seconds}s`, "--delay": `${delay}ms` } as CSSProperties} />
    </svg>
  );
}

/** The editor cursor that does the demonstrating on a slide. */
export function Cursor({ tone = "ink", className, style }: { tone?: "ink" | "accent"; className?: string; style?: CSSProperties }) {
  return (
    <svg className={classNames(styles.cursor, tone === "accent" && styles.cursorAccent, className)} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 2l18 8-8 3-3 8z" />
    </svg>
  );
}

/** Pixel size of every deck picture. Ones 1000px and wider also have an 800px copy. */
const IMAGE_SIZES: Record<string, number[]> = imageSizes;

export function paintingSource(src: string) {
  const [width, height] = IMAGE_SIZES[src] ?? [];
  if (!width) throw new Error(`"${src}" is missing from lib/deckImages.json`);
  const file = `/images/deck/${src}`;
  return {
    src: `${file}.webp`,
    srcSet: width >= 1000 ? `${file}-800.webp 800w, ${file}.webp ${width}w` : undefined,
    /* Two thirds on phones: a 3x screen gets the 800px copy, which looks the same there. */
    sizes: width >= 1000 ? "(max-width: 1100px) 66vw, 100vw" : undefined,
    width,
    height,
  };
}

/** Decorative by default; pass alt when the picture carries meaning. */
export function Painting({ src, alt = "", eager, className, focus }: { src: string; alt?: string; eager?: boolean; className?: string; focus?: string }) {
  return (
    <img
      {...paintingSource(src)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={classNames(styles.painting, className)}
      style={focus ? { objectPosition: focus } : undefined}
    />
  );
}

/** Type sizes in design px. `phone` is the size at 390px wide; `lead` is the line height. */
export function size(desktop: number, phone: number, lead?: number): CSSProperties {
  return { "--fs": desktop, "--fm": phone, "--lead": lead } as CSSProperties;
}

/** Delays an entrance, in milliseconds, for elements that are not an <At>. */
export function after(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

export { styles as deck };
