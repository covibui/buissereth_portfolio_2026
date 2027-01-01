"use client";

import { useEffect, useRef } from "react";
import styles from "./Deck.module.css";

/**
 * The only script behind the slides. It writes three things and leaves the rest
 * to CSS:
 *   data-in on a slide, once, when a third of the screen shows it
 *   --p on a slide (-1 below, 0 in place, 1 above), for drift and threads
 *   data-header-tone on <html>, so the header reads on the slide under it
 * Without JavaScript every slide renders in its finished state.
 */
export default function DeckMotion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    function update() {
      frame = 0;
      const height = window.innerHeight;
      for (const slide of slides) {
        const box = slide.getBoundingClientRect();
        if (box.top <= 40 && box.bottom > 40) root.dataset.headerTone = slide.dataset.header;
        if (box.top < height * 0.67 && box.bottom > 0) slide.dataset.in = "";
        if (!still && box.top < height && box.bottom > 0) {
          const p = box.top > 0 ? -box.top / height : Math.max(0, height - box.bottom) / height;
          slide.style.setProperty("--p", p.toFixed(4));
        }
      }
      const range = root.scrollHeight - height;
      bar.current?.style.setProperty("--progress", String(range > 0 ? window.scrollY / range : 0));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    if (!still) root.dataset.motion = "";
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.motion;
      delete root.dataset.headerTone;
    };
  }, []);

  return <div ref={bar} className={styles.progress} aria-hidden="true" />;
}
