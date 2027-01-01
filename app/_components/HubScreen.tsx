"use client";

import { useState } from "react";
import classNames from "classnames";
import styles from "./HubScreen.module.css";

/** Result lines as a share of the panel. The first hit is the one that matters. */
const GROUPS = [
  { name: "Documents", lines: [100, 76] },
  { name: "Projects", lines: [90, 61] },
  { name: "Themes", lines: [97, 70] },
  { name: "Vendors", lines: [84, 52] },
];

/** The content hub's two views. Overview counts for leaders; Search opens the files. */
export default function HubScreen() {
  const [view, setView] = useState<"overview" | "search">("search");

  return (
    <div className={styles.hub}>
      <div className={styles.switch} role="group" aria-label="View">
        {(["overview", "search"] as const).map((name) => (
          <button key={name} type="button" className="text-data" aria-pressed={view === name} onClick={() => setView(name)}>
            {name === "overview" ? "Overview" : "Search"}
          </button>
        ))}
      </div>
      <div className={styles.panel}>
        {view === "search" && <p className={classNames("text-data", styles.field)}>Search every team</p>}
        <ul className={classNames(styles.groups, view === "overview" && styles.overview)}>
          {GROUPS.map((group, index) => (
            <li key={group.name} className="text-data">
              {group.name}
              {group.lines.map((width, line) => (
                <i key={width} className={classNames(index === 0 && line === 0 && styles.hit)} style={{ width: `${width}%` }} />
              ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
