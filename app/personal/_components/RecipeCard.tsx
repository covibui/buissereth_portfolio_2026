"use client";

import { useRef, useState } from "react";
import classNames from "classnames";
import { Cursor, deck, size } from "@/components/Deck";
import { useStage } from "@/components/Deck/useStage";
import styles from "./RecipeCard.module.css";

/** The family's pernil recipe at single, double and triple. One recipe serves 8. */
const AMOUNTS = [
  { serves: 8, lines: ["5 to 10 lb bone-in pork shoulder", "5 to 8 cloves of garlic", "1 cup of sour orange juice", "1 large onion, chopped"] },
  { serves: 16, lines: ["10 to 20 lb bone-in pork shoulder", "10 to 16 cloves of garlic", "2 cups of sour orange juice", "2 large onions, chopped"] },
  { serves: 24, lines: ["15 to 30 lb bone-in pork shoulder", "15 to 24 cloves of garlic", "3 cups of sour orange juice", "3 large onions, chopped"] },
];

export default function RecipeCard() {
  const [times, setTimes] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const amount = AMOUNTS[times];

  // The cursor arrives on x2 and presses it once, unless the visitor got there first.
  useStage(card, () => {
    if (touched.current) return;
    setTimes(0);
    const timer = window.setTimeout(() => !touched.current && setTimes(1), 2600);
    return () => window.clearTimeout(timer);
  });

  return (
    <div ref={card} className={styles.card}>
      <p className="text-label">Meat</p>
      <h3 className={classNames(deck.type, deck.light)} style={size(54, 44)}>
        Pernil
      </h3>
      <div className={styles.scale} role="group" aria-label="Scale the recipe">
        <span className="text-data" aria-live="polite">
          Serves {amount?.serves}
        </span>
        {AMOUNTS.map((item, index) => (
          <button
            key={item.serves}
            type="button"
            className="text-data"
            aria-pressed={times === index}
            onClick={() => {
              touched.current = true;
              setTimes(index);
            }}
          >
            &times;{index + 1}
            {index === 1 && <Cursor tone="accent" className={styles.cursor} />}
          </button>
        ))}
      </div>
      <ul key={times} className={deck.body}>
        {amount?.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
