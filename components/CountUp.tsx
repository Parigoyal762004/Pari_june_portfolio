"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/motion";

/** "₹20 Cr" -> prefix "₹", number 20, suffix " Cr". */
function split(value: string) {
  const m = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], target: parseFloat(m[2]), suffix: m[3], raw: m[2] };
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts a figure up from zero when it scrolls into view. Anything without a
 * number in it, or any visitor who has asked for reduced motion, just gets the
 * final value — the point is emphasis, not a mandatory animation.
 */
export default function CountUp({
  value,
  duration = 1500,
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
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!parts || !inView || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setDisplay(parts.target * easeOutExpo(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, parts, duration]);

  if (!parts) return <span className={className}>{value}</span>;

  const shown = reduced ? parts.target : display;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {/* The full value stays available to assistive tech and to search. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parts.prefix}
        {shown.toFixed(decimals)}
        {parts.suffix}
      </span>
    </span>
  );
}
