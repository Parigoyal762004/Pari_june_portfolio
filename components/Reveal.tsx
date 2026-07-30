"use client";

import { ReactNode } from "react";
import { useInView } from "@/lib/motion";

export type RevealVariant =
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale"
  | "blur"
  | "mask";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Milliseconds to hold before this element starts moving. */
  delay?: number;
  /** Which direction it travels in from. Defaults to a gentle rise. */
  variant?: RevealVariant;
  /** Override the 760ms default, in milliseconds. */
  duration?: number;
  /** Fraction of the element that must be visible before it fires. */
  threshold?: number;
  /** Re-hide when scrolled back out of view. Off by default. */
  repeat?: boolean;
};

/**
 * Reveals its children when they scroll into view.
 *
 * The hidden and shown states live in globals.css keyed off `data-reveal`
 * and `data-shown`, which keeps the motion in one place, lets a single
 * prefers-reduced-motion rule switch all of it off, and means a JS failure
 * leaves the content visible instead of stuck at opacity 0.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  duration,
  threshold = 0.15,
  repeat = false,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold,
    once: !repeat,
  });

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-shown={inView ? "true" : "false"}
      className={className}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          ...(duration ? { "--reveal-dur": `${duration}ms` } : {}),
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
