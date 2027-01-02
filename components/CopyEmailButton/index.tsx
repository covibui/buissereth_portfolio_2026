"use client";

import { useCallback, useState, type ReactNode } from "react";
import Button from "@/components/Button";
import Toast, { type ToastMessage } from "@/components/Toast";

export interface CopyEmailButtonProps {
  email: string;
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
  /** Positions the confirmation; the parent decides where it hangs. */
  toastClassName?: string;
}

/** A solid pill that copies the email address and says so. */
export default function CopyEmailButton({ email, children, ariaLabel, className, toastClassName }: CopyEmailButtonProps) {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const dismissToast = useCallback(() => setToast(null), []);

  async function copyEmail() {
    // Rejects when permission is denied, and throws when the API is missing
    // (older browsers, or a page served without https).
    try {
      await navigator.clipboard.writeText(email);
      setToast({ text: "Copied to clipboard" });
    } catch {
      setToast({ text: `Couldn't copy. Email ${email}`, duration: 6000 });
    }
  }

  return (
    <>
      <Button onClick={copyEmail} variant="solid" className={className} ariaLabel={ariaLabel}>
        {children}
      </Button>
      <Toast message={toast} onDismiss={dismissToast} className={toastClassName} />
    </>
  );
}
