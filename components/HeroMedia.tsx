"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/motion";

type HeroMediaProps = {
  /** Single-frame still, a few KB. Paints immediately. */
  poster: string;
  /** Animated loop, ~1MB. Fetched after paint and cross-faded in. */
  anim?: string;
  alt: string;
  /** Pixels of counter-scroll drift. 0 disables the effect. */
  parallax?: number;
  /** Set on the one piece of media above the fold. */
  priority?: boolean;
  className?: string;
};

/** Skip the megabyte on metered or genuinely slow connections. */
function connectionIsCheap() {
  const c = (navigator as any).connection;
  if (!c) return true;
  if (c.saveData) return false;
  return !/(^|-)(2g|slow-2g)$/.test(c.effectiveType || "");
}

/**
 * Two-stage hero background. The poster is a ~14KB still that renders with
 * the HTML, so the hero is never a blank rectangle; the animated loop arrives
 * afterwards and fades over it. Before this, every page blocked on a 7-9MB
 * GIF before showing anything behind the headline.
 */
export default function HeroMedia({
  poster,
  anim,
  alt,
  parallax = 0,
  priority = false,
  className = "",
}: HeroMediaProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [animReady, setAnimReady] = useState(false);
  const reduced = useReducedMotion();

  // Stage two: fetch the loop, and only swap once it has actually decoded so
  // the cross-fade never lands on a half-drawn frame.
  useEffect(() => {
    if (!anim || reduced || !connectionIsCheap()) return;

    let cancelled = false;
    const img = new Image();
    img.decoding = "async";
    img.src = anim;
    const show = () => {
      if (!cancelled) setAnimReady(true);
    };
    if (img.decode) {
      img.decode().then(show).catch(show);
    } else {
      img.onload = show;
    }
    return () => {
      cancelled = true;
    };
  }, [anim, reduced]);

  // Parallax written straight to the node: a transform on every scroll frame
  // through React state would re-render the whole hero subtree.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !parallax || reduced) return;

    let frame = 0;
    const read = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      // -1 well above the viewport centre, +1 well below it.
      const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(offset * parallax).toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    el.style.willChange = "transform";
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.willChange = "";
      el.style.transform = "";
    };
  }, [parallax, reduced]);

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      // Overscan so parallax drift can't expose a bare edge.
      style={parallax && !reduced ? { top: -parallax, bottom: -parallax } : undefined}
    >
      {/* The poster carries the description; the loop on top is a duplicate. */}
      <img
        src={poster}
        alt={alt}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {anim && animReady && (
        <img
          src={anim}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full animate-fade-in object-cover"
        />
      )}
    </div>
  );
}
