"use client";

import { ElementType, Fragment } from "react";
import { useInView } from "@/lib/motion";

/**
 * Reveals a headline word by word. The animated words are hidden from
 * assistive tech and the whole string is exposed once in a visually hidden
 * span, so a screen reader reads a sentence instead of a word list.
 */
export default function WordReveal({
  text,
  as: Tag = "h2",
  className = "",
  step = 55,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  /** Milliseconds between consecutive words. */
  step?: number;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.2 });
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="word-reveal"
        data-shown={inView ? "true" : "false"}
      >
        {words.map((word, i) => (
          // The space sits between the boxes, not inside them: an inline-block
          // ending in a space offers the line no break opportunity and the
          // whole headline stops wrapping.
          <Fragment key={`${word}-${i}`}>
            <span style={{ transitionDelay: `${delay + i * step}ms` }}>
              {word}
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
