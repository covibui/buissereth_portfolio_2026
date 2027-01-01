"use client";

import { useState, type CSSProperties } from "react";
import classNames from "classnames";
import { At, Painting, SelectionBox, deck } from "@/components/Deck";
import styles from "./TryOn.module.css";

const SHADES = ["#22170F", "#423318", "#6F411D", "#885A25", "#927639", "#AC9754"];

/** The try-on idea, playable: pick a shade, compare before and after. */
export default function TryOn() {
  const [shade, setShade] = useState(3);
  const [after, setAfter] = useState(true);

  return (
    <>
      <At x={846} y={552} w={340} h={392} className={styles.portrait}>
        <Painting src="try-on" alt="Painted portrait of a woman in profile, with a face-tracking frame over it" />
        <span
          className={styles.tint}
          style={{ "--shade": SHADES[shade], opacity: after ? 0.55 : 0 } as CSSProperties}
          aria-hidden="true"
        />
        <span className={classNames(styles.face, deck.pop)}>
          <SelectionBox />
        </span>
      </At>
      <At x={1218} y={552} w={174} h={392} className={styles.controls}>
        <fieldset className={styles.shades}>
          <legend className="text-label">Shade</legend>
          {SHADES.map((color, index) => (
            <label key={color} style={{ "--shade": color } as CSSProperties}>
              <input type="radio" name="shade" checked={shade === index} onChange={() => setShade(index)} aria-label={`Shade ${index + 1}`} />
            </label>
          ))}
        </fieldset>
        <div className={styles.compare} role="group" aria-label="Compare">
          <button type="button" className="text-data" aria-pressed={!after} onClick={() => setAfter(false)}>
            Before
          </button>
          <button type="button" className="text-data" aria-pressed={after} onClick={() => setAfter(true)}>
            After
          </button>
        </div>
      </At>
    </>
  );
}
