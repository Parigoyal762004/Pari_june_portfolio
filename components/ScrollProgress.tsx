"use client";

import { useScrollProgress } from "@/lib/motion";

/**
 * Hairline reading-progress bar across the very top of the page. Runs through
 * the palette accents so it reads as part of the design rather than a browser
 * affordance bolted on.
 */
export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[120] h-[3px] bg-transparent"
    >
      <div
        className="h-full origin-left transition-transform duration-150 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          background:
            "linear-gradient(90deg, #59B292 0%, #FFC94D 34%, #FA6781 67%, #6B4E7A 100%)",
        }}
      />
    </div>
  );
}
