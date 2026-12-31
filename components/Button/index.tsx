import type { ReactNode } from "react";
import classNames from "classnames";
import styles from "./Button.module.css";

interface ButtonBase {
  children: ReactNode;
  /** "solid" is the ink pill; "outline" is the quieter one. Defaults to "outline". */
  variant?: "solid" | "outline";
  className?: string;
  /** Accessible name, when the visible label alone does not say what happens. */
  ariaLabel?: string;
}

/** Pass `href` for a link, or `onClick` for a real button. */
export type ButtonProps = ButtonBase & ({ href: string; onClick?: never } | { href?: never; onClick: () => void });

export default function Button({ children, variant = "outline", className, ariaLabel, href, onClick }: ButtonProps) {
  const classes = classNames("text-label", styles.button, variant === "solid" && styles.solid, className);

  if (href !== undefined) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
}
