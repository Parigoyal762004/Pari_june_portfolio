"use client";

import { useId, useState } from "react";

export type QA = { q: string; a: string };

/**
 * Replaces a set of bare <details> elements. A real button plus an
 * aria-controls'd region gives assistive tech the expanded state, and the
 * 0fr -> 1fr grid row animates the panel open without hardcoding a height.
 */
export default function Accordion({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="grid">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const buttonId = `${base}-button-${i}`;

        return (
          <div
            key={item.q}
            className="border-t border-ink/15 last:border-b"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.2rem,2.8vw,1.7rem)] transition-colors hover:text-coral"
              >
                {item.q}
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xl text-coral transition-transform duration-350 ease-reveal ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              data-open={isOpen ? "true" : "false"}
              // A 0fr row still leaves the text in the accessibility tree, so
              // a screen reader would read every answer whether open or not.
              // `inert` takes the collapsed panel out of it without needing
              // display:none, which would kill the open animation.
              {...(!isOpen ? ({ inert: "" } as Record<string, string>) : {})}
            >
              <div>
                <p className="max-w-[65ch] pb-6 text-ink-soft">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
