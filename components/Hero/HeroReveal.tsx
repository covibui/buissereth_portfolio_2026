"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import classNames from "classnames";
import ArrowLink from "@/components/ArrowLink";
import Button from "@/components/Button";
import { pickRandomRevealImage } from "@/lib/revealImages";
import { DARK_LUMINANCE_THRESHOLD, measureImageLuminance } from "@/lib/imageLuminance";
import type { HeroProps } from "./index";
import styles from "./Hero.module.css";

/** The same props as Hero, with the three text fields already turned into HTML on the server. */
export type HeroRevealProps = Omit<HeroProps, "eyebrow" | "headline" | "lede"> & {
  eyebrowHtml: string;
  headlineHtml: string;
  ledeHtml?: string;
};

export default function HeroReveal({
  eyebrowHtml,
  headlineHtml,
  ledeHtml,
  ledeVariant = "plain",
  size = "compact",
  showReveal = true,
  revealLabel,
  revealAlign = "left",
  backHref,
  backLabel,
  ledeAside,
  serifAccent = false,
}: HeroRevealProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  // Whether a reveal image actually loaded, and whether it's dark enough that
  // ink/accent copy over it needs to flip to white.
  const [hasImage, setHasImage] = useState(false);
  const [imageIsDark, setImageIsDark] = useState(false);

  // Pick a random reveal image on every mount (page load, refresh, or client-side
  // navigation) and inject it as the placeholder's background. Runs only on the
  // client, so the randomness never causes a server/client hydration mismatch.
  // Falls back to the CSS placeholder pattern when the image pool is empty.
  useEffect(() => {
    if (!showReveal) return;
    const el = placeholderRef.current;
    const src = pickRandomRevealImage();
    if (!el || !src) return;
    el.style.backgroundImage = `url("${src}")`;
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.style.backgroundRepeat = "no-repeat";
    setHasImage(true);

    // Sample the image and flip the hero's ink/accent to white over a dark one,
    // so the eyebrow, headline and reveal pill stay legible. An unmeasurable
    // image leaves the default dark-on-paper treatment in place.
    let cancelled = false;
    measureImageLuminance(src).then((luminance) => {
      if (cancelled || luminance === null) return;
      setImageIsDark(luminance < DARK_LUMINANCE_THRESHOLD);
    });
    return () => {
      cancelled = true;
    };
  }, [showReveal]);

  // The title layers are masked by the same cursor hole as the overlay, but from
  // their own origin, so they get their own pair of coordinates.
  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const overlay = overlayRef.current;
    const title = titleRef.current;
    if (!overlay || !title) return;
    const titleRect = title.getBoundingClientRect();
    title.style.setProperty("--tx", `${event.clientX - titleRect.left}px`);
    title.style.setProperty("--ty", `${event.clientY - titleRect.top}px`);
    const rect = event.currentTarget.getBoundingClientRect();
    overlay.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    overlay.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  function handleMouseLeave() {
    const overlay = overlayRef.current;
    const title = titleRef.current;
    if (!overlay || !title) return;
    title.style.setProperty("--tx", "-400px");
    title.style.setProperty("--ty", "-400px");
    overlay.style.setProperty("--mx", "-400px");
    overlay.style.setProperty("--my", "-400px");
  }

  const eyebrowClasses = classNames("text-label", styles.eyebrow);
  const headlineClasses = classNames(
    "text-display",
    size === "large" ? "text-hero" : "text-headline",
    styles.headline,
    serifAccent && styles.serifAccent,
  );

  const ledeClasses = classNames(
    "text-body",
    ledeVariant === "divider" ? styles.metaLede : styles.lede,
    showReveal && styles.ledeHighlight,
  );

  const ledeEl = ledeHtml ? <p className={ledeClasses} dangerouslySetInnerHTML={{ __html: ledeHtml }} /> : null;

  return (
    <section
      className={classNames(styles.hero, showReveal && revealed && styles.revealed, showReveal && imageIsDark && styles.darkImage)}
      onMouseMove={showReveal ? handleMouseMove : undefined}
      onMouseLeave={showReveal ? handleMouseLeave : undefined}
    >
      {showReveal && (
        <>
          <div ref={placeholderRef} className={styles.placeholder} aria-hidden="true">
            {revealLabel && !hasImage && (
              <span className={classNames(styles.placeholderLabel, revealAlign === "right" && styles.alignRight)}>
                {revealLabel}
              </span>
            )}
          </div>
          <div
            ref={overlayRef}
            aria-hidden="true"
            className={classNames(styles.overlay, revealed && styles.overlayHidden)}
          />
        </>
      )}

      <div className={styles.content}>
        {backHref && backLabel && (
          <ArrowLink href={backHref} direction="back" className={styles.back}>
            {backLabel}
          </ArrowLink>
        )}
        <div ref={titleRef} className={styles.title}>
          {showReveal && <div className={styles.scrim} aria-hidden="true" />}
          <p className={eyebrowClasses} dangerouslySetInnerHTML={{ __html: eyebrowHtml }} />
          <h1 className={headlineClasses} dangerouslySetInnerHTML={{ __html: headlineHtml }} />
          {/* The same words in the color that reads over the photo, shown only
              inside the cursor hole. */}
          {showReveal && !revealed && (
            <div className={styles.titleInHole} aria-hidden="true">
              <p className={eyebrowClasses} dangerouslySetInnerHTML={{ __html: eyebrowHtml }} />
              <p className={headlineClasses} dangerouslySetInnerHTML={{ __html: headlineHtml }} />
            </div>
          )}
        </div>
        {ledeVariant === "divider" ? (
          <div className={styles.metaRow}>
            {ledeEl}
            {ledeAside && (showReveal ? <div className={styles.asideHighlight}>{ledeAside}</div> : ledeAside)}
          </div>
        ) : (
          ledeEl
        )}
      </div>

      {showReveal && (
        <Button className={styles.toggle} onClick={() => setRevealed((value) => !value)}>
          <span className={classNames(styles.dot, revealed && styles.dotFilled)} aria-hidden="true" />
          {revealed ? "Cover image" : "Reveal image"}
        </Button>
      )}
    </section>
  );
}
