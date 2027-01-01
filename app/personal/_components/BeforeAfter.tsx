"use client";

import { useState, type CSSProperties } from "react";
import classNames from "classnames";
import { Painting } from "@/components/Deck";
import styles from "./BeforeAfter.module.css";

/** Drag to finish the yard. The range input makes it work by keyboard and screen reader too. */
export default function BeforeAfter() {
  const [split, setSplit] = useState(44.5);

  return (
    <div className={styles.frame} style={{ "--split": `${split}%` } as CSSProperties}>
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
        onChange={(event) => setSplit(Number(event.target.value))}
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
