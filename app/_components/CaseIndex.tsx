"use client";

import { useState, type PointerEvent } from "react";
import classNames from "classnames";
import { deck } from "@/components/Deck";
import { INDEX_CASES } from "./cases";
import styles from "./CaseIndex.module.css";

/** Nine rows. A mouse brings each case's painting to the cursor; a phone shows it in the row. */
export default function CaseIndex() {
  const [active, setActive] = useState<string | null>(null);
  const [at, setAt] = useState({ x: 0, y: 0 });

  function follow(event: PointerEvent<HTMLOListElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    setAt({ x: event.clientX - box.left, y: event.clientY - box.top });
  }

  return (
    <ol className={styles.list} onPointerMove={follow} onPointerLeave={() => setActive(null)}>
      {INDEX_CASES.map((item, index) => (
        <li key={item.slug} onPointerEnter={(event) => event.pointerType === "mouse" && setActive(item.slug)}>
          <a href={item.href} className={styles.row}>
            <span className={classNames(deck.small, styles.number)}>{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.name}>
              <span className={classNames(deck.body, deck.strong)}>{item.name}</span>
              <span className={classNames(deck.small, deck.muted)}>{item.client}</span>
            </span>
            <span className={classNames(deck.small, styles.kind)}>{item.kind}</span>
            <span className={classNames(deck.small, styles.when)}>{item.when}</span>
            <img src={`/images/deck/thumb-${item.slug}.webp`} alt="" loading="lazy" className={styles.tile} />
          </a>
        </li>
      ))}
      <li aria-hidden="true" className={styles.floatItem}>
        {active && (
          <img
            src={`/images/deck/thumb-${active}.webp`}
            alt=""
            className={styles.float}
            style={{ transform: `translate(${at.x + 24}px, ${at.y - 70}px)` }}
          />
        )}
      </li>
    </ol>
  );
}
