"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classNames from "classnames";
import type { SiteConfig } from "@/lib/types";
import Button from "@/components/Button";
import Toast, { type ToastMessage } from "@/components/Toast";
import styles from "./Header.module.css";

export default function Header({ config }: { config: SiteConfig }) {
  const pathname = usePathname();
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const dismissToast = useCallback(() => setToast(null), []);

  async function copyEmail() {
    // Rejects when permission is denied, and throws when the API is missing
    // (older browsers, or a page served without https).
    try {
      await navigator.clipboard.writeText(config.email);
      setToast({ text: "Copied to clipboard" });
    } catch {
      setToast({ text: `Couldn't copy. Email ${config.email}`, duration: 6000 });
    }
  }

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.wordmark}>
        <img src="/mark.png" alt={`${config.name} mark`} width={26} height={26} />
        <span className={styles.name}>{config.name}</span>
        <span className={styles.discipline}>{config.discipline}</span>
      </Link>
      <nav>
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
            <Button onClick={copyEmail} variant="solid" className={styles.contact} ariaLabel="Contact: copy email address">
              Contact
              <svg className={styles.copyIcon} viewBox="0 0 12 12" aria-hidden="true">
                <path d="M4 4h7v7H4zM8 4V1H1v7h3" />
              </svg>
            </Button>
          </li>
        </ul>
      </nav>
      <Toast message={toast} onDismiss={dismissToast} className={styles.toast} />
    </header>
  );
}
