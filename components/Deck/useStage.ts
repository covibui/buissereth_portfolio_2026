"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Runs when the stage around an element arrives, for entrances CSS can't do
 * alone. `play` may return a cleanup; it runs when the stage leaves. Does nothing
 * when motion is off.
 */
export function useStage(element: RefObject<HTMLElement | null>, play: () => void | (() => void)) {
  const latest = useRef(play);
  useEffect(() => {
    latest.current = play;
  });

  useEffect(() => {
    const stage = element.current?.closest<HTMLElement>("[data-stage]");
    if (!stage) return;
    let stop: void | (() => void);
    let playing = false;

    function check() {
      const arrived = stage?.dataset.in !== undefined && document.documentElement.dataset.motion !== undefined;
      if (arrived === playing) return;
      playing = arrived;
      if (arrived) stop = latest.current();
      else stop?.();
    }
    const observer = new MutationObserver(check);
    observer.observe(stage, { attributes: true, attributeFilter: ["data-in"] });
    check();
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, [element]);
}
