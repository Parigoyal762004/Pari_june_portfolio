"use client";

import { useScrollProgress, scrollToTarget } from "@/lib/motion";

/** Appears once there's meaningful scroll behind you, not before. */
export default function BackToTop() {
  const progress = useScrollProgress();
  const visible = progress > 0.12;

  return (
    <button
      type="button"
      onClick={() => scrollToTarget()}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-[110] grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-cream/85 text-ink shadow-soft backdrop-blur-md transition-all duration-350 ease-reveal hover:border-ink/40 hover:bg-cream md:bottom-8 md:right-8 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7.5 12.5V2.5M7.5 2.5L3 7M7.5 2.5L12 7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
