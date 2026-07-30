"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "@/lib/motion";

/** "₹20 Cr" -> prefix "₹", number 20, suffix " Cr". */
function split(value: string) {
  const m = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], target: parseFloat(m[2]), suffix: m[3], raw: m[2] };
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts a figure up from zero when it scrolls into view.
 *
 * The animating text is written straight to the DOM node. Driving it through
 * React state meant four of these each re-rendering every frame — ~240
 * renders a second, on top of the scroll listeners and reveal transitions
 * running at the same moment, which made the whole strip stutter.
 */
export default function CountUp({
  value,
  duration = 1100,
  className = "",
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const parts = split(value);
  const decimals = parts?.raw.includes(".") ? parts.raw.split(".")[1].length : 0;
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const reduced = useReducedMotion();
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = numRef.current;
    if (!parts || !node) return;

    const fmt = (n: number) =>
      `${parts.prefix}${n.toFixed(decimals)}${parts.suffix}`;

    // Rendered on the server as the final value so no-JS and search see a real
    // number. Once JS is running, park it at zero while it's still below the
    // fold, so arriving at the strip never shows a value snapping backwards.
    if (reduced) {
      node.textContent = fmt(parts.target);
      return;
    }
    if (!inView) {
      node.textContent = fmt(0);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      node.textContent = fmt(parts.target * easeOutExpo(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, parts, decimals, duration]);

  if (!parts) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {/* The full value stays available to assistive tech and to search. */}
      <span className="sr-only">{value}</span>
      <span ref={numRef} aria-hidden="true">
        {/* Server-rendered as the final value, so a visitor who lands with the
            strip already on screen never sees a zero. */}
        {parts.prefix}
        {parts.target.toFixed(decimals)}
        {parts.suffix}
      </span>
    </span>
  );
}
