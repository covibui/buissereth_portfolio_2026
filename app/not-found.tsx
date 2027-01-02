import ArrowLink from "@/components/ArrowLink";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <p className={`text-data ${styles.code}`}>404</p>
      <h1 className={`text-display text-headline ${styles.title}`}>This page hasn&rsquo;t been framed yet.</h1>
      <ArrowLink href="/" direction="back">
        Back home
      </ArrowLink>
    </div>
  );
}
