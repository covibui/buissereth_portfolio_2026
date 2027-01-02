"use client";

import { useState, type CSSProperties } from "react";
import styles from "./Exhibits.module.css";

const SHADES = ["#22170F", "#423318", "#6F411D", "#885A25", "#927639", "#AC9754"];

/** The lead figure of case 05: pick a tone, compare before and after. */
export default function Shades({ src }: { src: string }) {
  const [shade, setShade] = useState(3);
  const [after, setAfter] = useState(true);

  return (
    <div className={styles.tryOn}>
      <div className={styles.portrait}>
        <img src={src} alt="Painted portrait of a woman in profile, with a face-tracking frame over it" width={594} height={684} />
        <span className={styles.tint} style={{ "--shade": SHADES[shade], opacity: after ? 0.55 : 0 } as CSSProperties} aria-hidden="true" />
        <span className={styles.track} aria-hidden="true" />
      </div>
      <div className={styles.controls}>
        <fieldset>
          <legend className="text-label">Shade</legend>
          {SHADES.map((color, index) => (
            <label key={color} style={{ "--shade": color } as CSSProperties}>
              <input type="radio" name="case-shade" checked={shade === index} onChange={() => setShade(index)} aria-label={`Shade ${index + 1}`} />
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
      </div>
    </div>
  );
}
