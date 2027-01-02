import type { CSSProperties, ReactNode } from "react";
import cx from "classnames";
import styles from "./Tiles.module.css";

/* A bento is a 12-column grid of flat tiles. At 900px and below it has two
   columns, and on a phone each tile takes the full width at its own height. */

export type TileTone = "sand" | "tan" | "ink" | "paper";

export interface TileProps {
  label: string;
  tone?: TileTone;
  /** Columns and rows on a wide screen. */
  cols: number;
  rows?: number;
  /** Takes both columns on a tablet. */
  wide?: boolean;
  className?: string;
  children: ReactNode;
}

export function Bento({ children }: { children: ReactNode }) {
  return <div className={styles.bento}>{children}</div>;
}

export function Tile({ label, tone = "sand", cols, rows = 1, wide, className, children }: TileProps) {
  return (
    <section className={cx(styles.tile, styles[tone], wide && styles.wide, className)} style={{ "--cols": cols, "--rows": rows } as CSSProperties}>
      <h3 className={cx("text-data", styles.label)}>{label}</h3>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

export function Say({ children }: { children: ReactNode }) {
  return <p className={styles.say}>{children}</p>;
}

/* Real screens, flattened with the client's name covered. A screen drawn for a
   desktop keeps a readable width on a phone and scrolls inside its own box. */

export interface ScreenProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Width on a phone. Leave it out when the picture still reads at full width. */
  phone?: number;
  /** On a phone, show only this part: where it starts and how wide it is, as shares of the picture. */
  focus?: [number, number];
  /** Share of the row, for two screens of different widths. */
  share?: number;
  full?: boolean;
}

export function Screens({ caption, screens }: { caption: string; screens: ScreenProps[] }) {
  return (
    <figure className={styles.screens}>
      {screens.map((screen) => {
        const [from, part] = screen.focus ?? [0, 1];
        const style = {
          "--phone": screen.phone ? `${screen.phone}px` : `${100 / part}%`,
          "--from": `${(-100 * from) / part}%`,
          "--share": screen.share ?? 1,
        } as CSSProperties;
        const image = <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" decoding="async" />;
        return screen.phone ? (
          <div key={screen.src} className={cx(styles.screen, screen.full && styles.full)} style={style} role="region" aria-label="Screen, scrolls sideways on a phone" tabIndex={0}>
            {image}
          </div>
        ) : (
          <div key={screen.src} className={cx(styles.screen, screen.full && styles.full)} style={style}>
            {image}
          </div>
        );
      })}
      <figcaption className={cx("text-data", styles.caption)}>{caption}</figcaption>
    </figure>
  );
}
