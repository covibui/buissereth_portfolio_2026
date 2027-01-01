"use client";

import { useRef, useState, type CSSProperties } from "react";
import classNames from "classnames";
import { Painting } from "@/components/Deck";
import { useStage } from "@/components/Deck/useStage";
import styles from "./BeforeAfter.module.css";

/** Where the edge rests: percent of the picture still a sketch. */
const REST = 44.5;

/** Drag to finish the yard. The range input makes it work by keyboard and screen reader too. */
export default function BeforeAfter() {
  const [split, setSplit] = useState(REST);
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Starts as all sketch. The edge pulls left once to show what is under it.
  useStage(frame, () => {
    if (touched.current) return;
    let request = 0;
    let start = 0;
    setSplit(100);
    function pull(now: number) {
      start ||= now;
      const t = Math.min(1, Math.max(0, (now - start - 900) / 2200));
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      if (touched.current) return;
      setSplit(100 - (100 - REST) * eased);
      if (t < 1) request = requestAnimationFrame(pull);
    }
    request = requestAnimationFrame(pull);
    return () => cancelAnimationFrame(request);
  });

  return (
    <div ref={frame} className={styles.frame} style={{ "--split": `${split}%` } as CSSProperties}>
      <Painting src="phoenix" alt="Gauguin's painting of a garden, standing in for the finished yard" />
      <div className={styles.before}>
        <Painting src="phoenix-sketch" alt="The same garden as a bare outline sketch" />
      </div>
      <span className={classNames("text-label", styles.tag, styles.tagBefore)}>What they saw</span>
      <span className={classNames("text-label", styles.tag, styles.tagAfter)}>What I saw</span>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={split}
        onChange={(event) => {
          touched.current = true;
          setSplit(Number(event.target.value));
        }}
        aria-valuetext={`${Math.round(split)}% sketch, ${100 - Math.round(split)}% finished yard`}
        aria-label="Compare what they saw with what I saw"
        className={styles.range}
      />
      <span className={styles.handle} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M4 12h16" />
        </svg>
      </span>
    </div>
  );
}
