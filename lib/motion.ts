"use client";

import { useEffect, useRef, useState } from "react";

/** True when the visitor has asked their OS to reduce motion. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Fires once an element scrolls into view. `rootMargin` pulls the trigger
 * line up from the bottom edge so a reveal has already started by the time
 * the element is comfortably on screen, instead of visibly popping in.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -12% 0px",
  once = true,
}: { threshold?: number; rootMargin?: string; once?: boolean } = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No observer support: show everything rather than hiding it forever.
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    // Measure directly as well as observing. An observer that never reports —
    // because the element was already on screen when it was created, because
    // the tab wasn't compositing, because a threshold never quite got crossed —
    // leaves content stuck at opacity 0 forever, which is a far worse failure
    // than revealing something a beat early. Anything within a screen of the
    // viewport is shown outright.
    const showIfNear = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh && r.bottom > -vh) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (showIfNear() && once) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.unobserve(entry.target);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);

    // Same measurement on scroll, throttled to one frame and torn down the
    // moment it succeeds. The observer normally wins the race; this only
    // matters when it doesn't fire at all, and then it's the difference
    // between a section that reveals and a section that stays blank.
    let frame = 0;
    let done = false;
    const cleanupBackstop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    const check = () => {
      frame = 0;
      if (showIfNear() && once) {
        done = true;
        cleanupBackstop();
      }
    };
    function onScroll() {
      if (!frame && !done) frame = requestAnimationFrame(check);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // And once more after layout and fonts have settled.
    const t = window.setTimeout(check, 1200);

    return () => {
      window.clearTimeout(t);
      cleanupBackstop();
      io.disconnect();
    };
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}

/** Raw scrollY plus the direction of the last move, rAF-throttled. */
export function useScrollDirection() {
  const [state, setState] = useState<{ y: number; dir: "up" | "down" }>({
    y: 0,
    dir: "up",
  });

  useEffect(() => {
    let frame = 0;
    let last = window.scrollY;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      // Ignore sub-pixel jitter and iOS rubber-banding past the top.
      if (Math.abs(y - last) < 6) return;
      setState({ y, dir: y > last ? "down" : "up" });
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    setState({ y: window.scrollY, dir: "up" });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return state;
}

/** Scroll to an element (or the top) honouring the motion preference. */
export function scrollToTarget(id?: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}
