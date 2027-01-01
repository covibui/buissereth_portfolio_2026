"use client";

import { useState } from "react";
import classNames from "classnames";
import { deck, size } from "@/components/Deck";
import styles from "./RecipeCard.module.css";

/** Quantities at single, double and triple, from the family's pernil recipe. */
const AMOUNTS = [
  { serves: 16, lines: ["2 bone-in pork shoulders", "10 to 16 cloves of garlic", "4 oranges and 2 limes", "2 large onions"] },
  { serves: 32, lines: ["4 bone-in pork shoulders", "20 to 32 cloves of garlic", "8 oranges and 4 limes", "4 large onions"] },
  { serves: 48, lines: ["6 bone-in pork shoulders", "30 to 48 cloves of garlic", "12 oranges and 6 limes", "6 large onions"] },
];

export default function RecipeCard() {
  const [times, setTimes] = useState(0);
  const amount = AMOUNTS[times];

  return (
    <div className={styles.card}>
      <p className="text-label">Meat</p>
      <h3 className={classNames(deck.type, deck.light)} style={size(54, 44)}>
        Pernil
      </h3>
      <div className={styles.scale} role="group" aria-label="Scale the recipe">
        <span className="text-data" aria-live="polite">
          Serves {amount?.serves}
        </span>
        {AMOUNTS.map((item, index) => (
          <button key={item.serves} type="button" className="text-data" aria-pressed={times === index} onClick={() => setTimes(index)}>
            &times;{index + 1}
          </button>
        ))}
      </div>
      <ul className={deck.body}>
        {amount?.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
