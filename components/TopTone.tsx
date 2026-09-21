"use client";

import { useEffect } from "react";

/**
 * Keeps the fixed top bar readable over whatever is under it. It asks the
 * browser what is actually painted beneath the bar (so a card that paper has
 * slid over counts as covered) and borrows that section's colours: its text
 * colour for the bar's text, its ground for the bar's ground, so copy that
 * scrolls underneath disappears instead of colliding with the links.
 */
export default function TopTone() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let last = "";

    const sample = () => {
      raf = 0;
      const x = window.innerWidth / 2;
      const y = 20;
      for (const el of document.elementsFromPoint(x, y)) {
        if (el.closest(".top, .deck, .reel, .subs, .prev")) continue;
        const toned = el.closest<HTMLElement>("[data-fg]");
        if (!toned) continue;
        const fg = toned.dataset.fg || "";
        const bg = toned.dataset.bg || "transparent";
        if (fg + bg !== last) {
          root.style.setProperty("--top-fg", fg);
          root.style.setProperty("--top-bg", bg);
          last = fg + bg;
        }
        return;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(sample);
    };

    sample();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    // The cold open changes its own tone mid-scroll; it tells us when.
    window.addEventListener("tone", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("tone", queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
