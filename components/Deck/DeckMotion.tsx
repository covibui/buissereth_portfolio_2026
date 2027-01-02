"use client";

import { useEffect, useRef } from "react";
import styles from "./Deck.module.css";
import { createHeaderQuery } from "./headerQuery";

/** How much of a stage must be on screen before its entrance plays. */
const ARRIVED = 0.6;
/** An entrance waits this long for its painting, in milliseconds, then plays without it. */
const PATIENCE = 1500;

/**
 * The only script behind the slides. It writes four things and leaves the rest
 * to CSS:
 *   data-in on a stage (a slide, or half of one) once most of it is on screen.
 *     It comes off when the stage is out of sight, so the entrance plays again.
 *   --p on a slide (-1 below, 0 in place, 1 above), for the covers' parallax
 *   data-header-tone, data-mark-tone and data-nav-tone on <html>, so the header
 *     reads on whatever is under it
 *   --progress on the bar, which glides after the scroll position
 * Without JavaScript every slide renders in its finished state.
 */
export default function DeckMotion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
    const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const headerQuery = createHeaderQuery();
    const paintings = stages.map((stage) => Array.from(stage.querySelectorAll<HTMLImageElement>(`.${styles.painting}`)));
    const arrivals = new Map<HTMLElement, number>();
    let frame = 0;
    let glide = 0;
    let shown = 0;
    let target = 0;

    function glideOn() {
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0004) shown = target;
      bar.current?.style.setProperty("--progress", shown.toFixed(4));
      glide = shown === target ? 0 : requestAnimationFrame(glideOn);
    }

    function update() {
      frame = 0;
      // Every read comes before the first write. Mixing them makes the browser
      // lay the page out again for each slide.
      const height = window.innerHeight;
      const range = root.scrollHeight - height;
      const boxes = slides.map((slide) => slide.getBoundingClientRect());
      const areas = stages.map((stage) => {
        const box = stage.getBoundingClientRect();
        // On desktop a half has no box of its own; it arrives with its slide.
        return box.height > 0 ? box : (stage.parentElement ?? stage).getBoundingClientRect();
      });
      const current = boxes.findIndex((box) => box.top <= 40 && box.bottom > 40);
      const tones = slides[current] ? headerQuery(slides[current]) : null;

      if (tones) {
        root.dataset.headerTone = tones.ground;
        root.dataset.markTone = tones.mark;
        root.dataset.navTone = tones.nav;
      }
      areas.forEach((box, index) => {
        const stage = stages[index];
        if (!stage) return;
        const visible = Math.min(box.bottom, height) - Math.max(box.top, 0);
        const pictures = paintings[index] ?? [];
        // Fetched two screens ahead, so a quick scroll doesn't outrun them.
        if (box.top < height * 3) for (const picture of pictures) picture.loading = "eager";
        if (visible >= Math.min(height, box.height) * ARRIVED) {
          if (stage.dataset.in !== undefined) return;
          if (!arrivals.has(stage)) {
            arrivals.set(stage, performance.now());
            window.setTimeout(schedule, PATIENCE);
          }
          const waited = performance.now() - (arrivals.get(stage) ?? 0);
          if (waited >= PATIENCE - 50 || pictures.every((picture) => picture.complete)) stage.dataset.in = "";
        } else if (visible <= 0) {
          delete stage.dataset.in;
          arrivals.delete(stage);
        }
      });
      if (!reduce.matches) {
        boxes.forEach((box, index) => {
          if (box.bottom <= 0 || box.top >= height) return;
          const p = box.top > 0 ? -box.top / height : Math.max(0, height - box.bottom) / height;
          slides[index]?.style.setProperty("--p", p.toFixed(4));
        });
      }
      target = range > 0 ? window.scrollY / range : 0;
      if (reduce.matches) shown = target;
      if (!glide) glide = requestAnimationFrame(glideOn);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function applyPreference() {
      if (reduce.matches) {
        delete root.dataset.motion;
        for (const slide of slides) slide.style.removeProperty("--p");
      } else {
        root.dataset.motion = "";
      }
      schedule();
    }

    applyPreference();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Paintings load late; the header needs their colors. Load events don't bubble.
    document.addEventListener("load", schedule, true);
    reduce.addEventListener("change", applyPreference);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(glide);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("load", schedule, true);
      reduce.removeEventListener("change", applyPreference);
      for (const key of ["motion", "headerTone", "markTone", "navTone"]) delete root.dataset[key];
    };
  }, []);

  return <div ref={bar} className={styles.progress} aria-hidden="true" />;
}
