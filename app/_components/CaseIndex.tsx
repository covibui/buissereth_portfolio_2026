"use client";

import { useRef, useState, type PointerEvent } from "react";
import classNames from "classnames";
import { after, deck } from "@/components/Deck";
import { INDEX_CASES } from "./cases";
import styles from "./CaseIndex.module.css";

/** Nine rows. A mouse brings each case's painting to the cursor; a phone shows it in the row. */
export default function CaseIndex() {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !list.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    // Written straight to the element: state here would re-render nine rows per mouse move.
    list.current.style.setProperty("--x", `${event.clientX - box.left}px`);
    list.current.style.setProperty("--y", `${event.clientY - box.top}px`);
  }

  return (
    <div ref={list} className={styles.frame} onPointerMove={follow} onPointerLeave={() => setActive(null)}>
      <ol className={styles.list}>
        {INDEX_CASES.map((item, index) => (
          <li key={item.slug} className={deck.fade} style={after(500 + index * 110)} onPointerEnter={(event) => event.pointerType === "mouse" && setActive(item.slug)}>
            <a href={item.href} className={styles.row}>
              <span className={classNames(deck.small, styles.number)}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.name}>
                <span className={classNames(deck.body, deck.strong)}>{item.name}</span>
                <span className={classNames(deck.small, deck.muted)}>{item.client}</span>
              </span>
              <span className={classNames(deck.small, styles.kind)}>{item.kind}</span>
              <span className={classNames(deck.small, styles.when)}>{item.when}</span>
              <img src={`/images/deck/thumb-${item.slug}.webp`} alt="" width={240} height={280} loading="lazy" className={styles.tile} />
            </a>
          </li>
        ))}
      </ol>
      {active && <img src={`/images/deck/thumb-${active}.webp`} alt="" width={240} height={280} className={styles.float} />}
    </div>
  );
}
