import { renderInlineMarkdown } from "@/lib/markdown";
import type { PointOfViewFrontmatter } from "@/lib/types";
import styles from "./PointOfView.module.css";

export default function PointOfView({ content }: { content: PointOfViewFrontmatter }) {
  const { eyebrow, lead, principles } = content;

  return (
    <section className={styles.pov}>
      <div className={styles.inner}>
        <p className={`text-label ${styles.eyebrow}`}>{eyebrow}</p>
        <h2
          className={`text-lead ${styles.lead}`}
          dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(lead) }}
        />
        <ol className={styles.principles}>
          {principles.map((principle, index) => (
            <li key={principle.title} className={styles.principle}>
              <span className={`text-data ${styles.num}`}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-subhead">{principle.title}</h3>
              <p className={`text-body ${styles.principleBody}`}>{principle.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
