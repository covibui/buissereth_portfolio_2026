import type { CaseOutcome } from "@/lib/types";
import styles from "./OutcomesGrid.module.css";

export default function OutcomesGrid({ outcomes }: { outcomes: CaseOutcome[] }) {
  return (
    <div className={styles.wrap}>
      <h2 className="text-label">What changed</h2>
      {outcomes.map((outcome) => (
        <div key={outcome.label} className={styles.row}>
          <p className="text-lead">{outcome.label}</p>
          <p className={`text-body ${styles.desc}`}>{outcome.description}</p>
        </div>
      ))}
    </div>
  );
}
