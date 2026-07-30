"use client";

import { useEffect, useRef } from "react";

/**
 * Hairline reading-progress bar across the very top of the page. Runs through
 * the palette accents so it reads as part of the design rather than a browser
 * affordance bolted on.
 *
 * The scale is written straight to the node. A React state update on every
 * scroll frame re-renders during the exact moment the page is trying to
 * scroll smoothly, which is precisely when you can least afford it.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;
    const read = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[120] h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left"
        style={{
          transform: "scaleX(0)",
          background:
            "linear-gradient(90deg, #59B292 0%, #FFC94D 34%, #FA6781 67%, #6B4E7A 100%)",
        }}
      />
    </div>
  );
}
