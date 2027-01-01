"use client";

import { usePathname } from "next/navigation";
import { isDeckPath } from "@/lib/deck";
import type { SiteConfig } from "@/lib/types";
import styles from "./Footer.module.css";

/** `year` comes from the server, so the browser never disagrees with the built page. */
export default function Footer({ config, year }: { config: SiteConfig; year: number }) {
  const { cta, links } = config.footer;
  const pathname = usePathname();

  // The slide pages close with a contact slide instead.
  if (isDeckPath(pathname)) return null;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <p className={`text-label ${styles.ctaLabel}`}>{cta.label}</p>
            <h2 className={`text-lead ${styles.ctaHeadline}`}>{cta.headline}</h2>
          </div>
          <a href={`mailto:${config.email}`} className={styles.email}>
            {config.email}
          </a>
        </div>
        <div className={styles.bottom}>
          <span>
            &copy; {year} {config.name}
          </span>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a href="#top" className={styles.back}>
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
