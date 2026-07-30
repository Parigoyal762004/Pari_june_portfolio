"use client";

import { useEffect, useState } from "react";
import { scrollToTarget } from "@/lib/motion";

export type SectionMark = { id: string; label: string; accent: string };

/**
 * Fixed dot rail that tracks which section you're reading and jumps to any of
 * them. Desktop only — on a phone it would eat thumb space next to the
 * scrollbar for no benefit.
 */
export default function SectionNav({ sections }: { sections: SectionMark[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // With several sections crossing the band at once, trust the one
        // showing the most of itself.
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setActive(best.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="Sections"
      className="fixed right-5 top-1/2 z-[95] hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {sections.map((s) => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollToTarget(s.id)}
            aria-label={`Go to ${s.label}`}
            aria-current={isActive ? "true" : undefined}
            className="group flex items-center gap-2.5 py-1"
          >
            <span
              className={`whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-all duration-350 ease-reveal ${
                isActive
                  ? "translate-x-0 text-ink opacity-100"
                  : "translate-x-1.5 text-ink-soft opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-350 ease-reveal ${
                isActive ? "h-2.5 w-2.5" : "h-1.5 w-1.5 bg-ink/25 group-hover:bg-ink/50"
              }`}
              style={
                isActive
                  ? { backgroundColor: s.accent, boxShadow: `0 0 10px ${s.accent}` }
                  : undefined
              }
            />
          </button>
        );
      })}
    </nav>
  );
}
