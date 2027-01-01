"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import classNames from "classnames";
import type { SiteConfig } from "@/lib/types";
import CopyEmailButton from "@/components/CopyEmailButton";
import { isDeckPath } from "@/lib/deck";
import styles from "./Header.module.css";

export default function Header({ config }: { config: SiteConfig }) {
  const pathname = usePathname();
  const onSlides = isDeckPath(pathname);

  return (
    <header className={classNames(styles.header, onSlides && styles.overlay, pathname === "/" && styles.overlayClear)}>
      <Link href="/" className={styles.wordmark} data-header-mark>
        <img src="/mark.png" alt="" width={26} height={26} />
        <span className={styles.name}>{config.name}</span>
        <span className={styles.discipline}>{config.discipline}</span>
      </Link>
      <nav aria-label="Main" data-header-nav>
        <ul className={styles.nav}>
          {config.nav.map((link) => {
            // Highlight the section for its index and every child route
            // (e.g. "Work" stays active on /work/<case-slug>).
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={classNames(styles.navLink, isActive && styles.navLinkActive)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <CopyEmailButton
              email={config.email}
              className={styles.contact}
              toastClassName={styles.toast}
              ariaLabel="Contact: copy email address"
            >
              Contact
              <svg className={styles.copyIcon} viewBox="0 0 12 12" aria-hidden="true">
                <path d="M4 4h7v7H4zM8 4V1H1v7h3" />
              </svg>
            </CopyEmailButton>
          </li>
        </ul>
      </nav>
    </header>
  );
}
