import type { ReactNode } from "react";
import classNames from "classnames";
import styles from "./CaseDiagram.module.css";

/* One diagram per case that has no publishable screens. Each one draws a
   structure already stated in that case's copy. None of them carries a measured
   result, and anything illustrative says so in its caption.

   They are HTML rather than exported images so the text stays sharp, reflows on
   a phone, and can be read by a screen reader. */

interface Diagram {
  /** The finding, shown under the diagram on the case page. */
  caption: string;
  body: ReactNode;
}

const cx = classNames;

/** Rows of number, term and note, with one row allowed to carry the accent. */
function Steps({ rows, accent }: { rows: { key: string; term: string; note: string }[]; accent: number }) {
  return (
    <ol className={styles.steps}>
      {rows.map((row, index) => (
        <li key={row.term} className={cx(styles.step, index === accent && styles.isAccent)}>
          <span className={`text-data ${styles.stepKey}`}>{row.key}</span>
          <span className="text-subhead">{row.term}</span>
          <span className={`text-data ${styles.stepNote}`}>{row.note}</span>
        </li>
      ))}
    </ol>
  );
}

const vmcItems = ["Flyer", "Instagram", "Front desk sign", "New hire training"];

const vmc: Diagram = {
  caption: "Before, each piece carried its own version of the brand. Now all four read from one source.",
  body: (
    <div className={styles.pair}>
      <div>
        <p className="text-label">Four versions</p>
        <ul className={cx(styles.list, styles.scattered)}>
          {vmcItems.map((item) => (
            <li key={item} className="text-subhead">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-label">One source</p>
        <ul className={cx(styles.list, styles.aligned)}>
          {vmcItems.map((item) => (
            <li key={item} className="text-subhead">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  ),
};

function Track({ label, steps, accent }: { label: string; steps: string[]; accent: number }) {
  return (
    <div>
      <p className="text-label">{label}</p>
      <ol className={styles.track}>
        {steps.map((step, index) => (
          <li key={step} className={cx("text-subhead", index === accent && styles.isAccent)}>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

const vitality: Diagram = {
  caption: "The same three steps in a different order. The second practice sets its system before the doors open.",
  body: (
    <div className={styles.stack}>
      <Track label="First practice" steps={["Open", "Grow", "Build the system"]} accent={2} />
      <Track label="Second practice" steps={["Build the system", "Open", "Grow"]} accent={0} />
    </div>
  ),
};

const corrections = [
  { from: "No one serves this corridor", to: "Four providers already do" },
  { from: "Grant money as startup capital", to: "A subcontract, booked as revenue" },
  { from: "No backhaul assumption", to: "Backhaul modeled, floor included" },
  { from: "Compliance as overhead", to: "Compliance as the reason to choose" },
];

const safePassage: Diagram = {
  caption: "Four corrections, all made before the plan reached a lender.",
  body: (
    <ol className={styles.steps}>
      {corrections.map((row, index) => (
        <li key={row.to} className={cx(styles.correction, index === 1 && styles.isAccent)}>
          <s className={`text-body ${styles.struck}`}>{row.from}</s>
          <span className="text-subhead">{row.to}</span>
        </li>
      ))}
    </ol>
  ),
};

/* Illustrative skin tones and lip shades. This is the one diagram where color is
   the subject, so it is the documented exception to the single-accent rule. */
const tones = ["#f3d9c6", "#e3b793", "#c98f66", "#a56a43", "#75452b", "#46291c"];
const shades = ["#c8566b", "#a8283b", "#d0603f", "#6f2440"];

const tryOn: Diagram = {
  caption:
    "The same four shades on six skin tones, beside the bare face. No shade reads the same way twice. Colors are illustrative.",
  body: (
    <div role="img" aria-label="A grid of six skin tones. Each row shows the bare tone, then the same four shades over it.">
      <div className={cx("text-data", styles.toneHead)}>
        <span>Bare</span>
        <span>A</span>
        <span>B</span>
        <span>C</span>
        <span>D</span>
      </div>
      {tones.map((tone) => (
        <div key={tone} className={styles.toneRow}>
          <span style={{ background: tone }} />
          {shades.map((shade) => (
            <span key={shade} style={{ background: tone }}>
              <i style={{ background: shade }} />
            </span>
          ))}
        </div>
      ))}
    </div>
  ),
};

const assetMovement: Diagram = {
  caption:
    "The documented route is a straight line. The real one bends around constraints, and each bend is a workaround worth designing for. Shape is illustrative.",
  body: (
    <div className={styles.stack}>
      <div>
        <p className="text-label">As documented</p>
        <svg viewBox="0 0 800 48" className={styles.route} aria-hidden="true">
          <path d="M8 24H792" />
          {[8, 204, 400, 596, 792].map((x) => (
            <circle key={x} cx={x} cy="24" r="7" />
          ))}
        </svg>
      </div>
      <div>
        <p className="text-label">As practiced</p>
        <svg viewBox="0 0 800 176" className={cx(styles.route, styles.routeReal)} aria-hidden="true">
          <path d="M8 88H204C250 88 230 16 302 16S350 88 400 88C450 88 420 160 500 160S560 88 596 88C640 88 650 40 690 40S750 88 792 88" />
          {[8, 204, 400, 596, 792].map((x) => (
            <circle key={x} cx={x} cy="88" r="7" />
          ))}
        </svg>
      </div>
    </div>
  ),
};

const research: Diagram = {
  caption: "The research in order. Two rounds of testing led to two prototypes, one for each persona.",
  body: (
    <Steps
      accent={4}
      rows={[
        { key: "01", term: "Heuristics", note: "a check of the landing page and sign-up" },
        { key: "02", term: "Personas", note: "two, from the interviews" },
        { key: "03", term: "Usability test 1", note: "with people who don't write code" },
        { key: "04", term: "Usability test 2", note: "a second round" },
        { key: "05", term: "Two prototypes", note: "one for each persona" },
      ]}
    />
  ),
};

const DIAGRAMS: Record<string, Diagram> = {
  "vmc-aesthetics": vmc,
  vitality,
  "dine-safe-passage": safePassage,
  "virtual-tryon-component-library": tryOn,
  "asset-movement-delivery": assetMovement,
  "ux-showcase": research,
};

export function hasDiagram(slug: string): boolean {
  return slug in DIAGRAMS;
}

export function diagramCaption(slug: string): string | undefined {
  return DIAGRAMS[slug]?.caption;
}

export interface CaseDiagramProps {
  slug: string;
  /** Hide from screen readers where the row's own text already says it. */
  decorative?: boolean;
}

export default function CaseDiagram({ slug, decorative = false }: CaseDiagramProps) {
  const diagram = DIAGRAMS[slug];
  if (!diagram) return null;
  return (
    <div className={styles.frame} aria-hidden={decorative || undefined}>
      <div className={styles.inner}>{diagram.body}</div>
    </div>
  );
}
