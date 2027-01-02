"use client";

import { useEffect } from "react";
import classNames from "classnames";
import styles from "./Toast.module.css";

export interface ToastMessage {
  text: string;
  /** Milliseconds on screen. Defaults to 2500. */
  duration?: number;
}

export interface ToastProps {
  /** Pass a new object to show a toast (or restart its timer), null to hide it. */
  message: ToastMessage | null;
  /** Called when the time is up. Keep it stable (useCallback), or the timer restarts. */
  onDismiss: () => void;
  /** Positions the toast; the parent decides where it sits. */
  className?: string;
}

export default function Toast({ message, onDismiss, className }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, message.duration ?? 2500);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  // The live region stays mounted: screen readers only announce changes inside
  // a region that was already there.
  return (
    <div role="status" className={className}>
      {message && <p className={classNames("text-body", styles.toast)}>{message.text}</p>}
    </div>
  );
}
