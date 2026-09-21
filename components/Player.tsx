"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { previously } from "@/lib/content";
import { Pause, Play } from "./Icons";

export type Seg = { n: number; id: string; label: string; color: string; blank?: boolean };
type Active = { name: string; stamp: string; say?: string; key: number };
type Recap = { since: string; items: { date: string; text: string }[] };

const CC_KEY = "pg:cc";
const LAST_KEY = "pg:last";

// Spelled out rather than Intl, which now writes "Sept" and would disagree
// with every other date on the page.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
};

const docTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

/**
 * The page is watched like a film. This is the control deck: play scrolls the
 * series at reading pace, the stamp says when in the year you are, CC turns
 * Pari's commentary on and off, and the reel along the bottom edge is the
 * colour script, one segment per season.
 *
 * Everything it knows comes from data attributes on the page. Scenes carry
 * data-scene, data-stamp, data-say and data-name; seasons carry data-season.
 */
export default function Player({ segs }: { segs: Seg[] }) {
  const [playing, setPlaying] = useState(false);
  const [cc, setCc] = useState(true);
  const [active, setActive] = useState<Active>({ name: "Cold open", stamp: "Now", key: 0 });
  const [sub, setSub] = useState({ text: "", show: false });
  const [recap, setRecap] = useState<Recap | null>(null);

  const reel = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const playingRef = useRef(false);
  const recapRef = useRef<Recap | null>(null);
  recapRef.current = recap;

  const reduced = () => document.documentElement.classList.contains("rm");

  const toggleCc = useCallback(() => {
    setCc((on) => {
      try {
        localStorage.setItem(CC_KEY, on ? "off" : "on");
      } catch {}
      return !on;
    });
  }, []);

  // Where each scene starts, for J and L.
  const skip = useCallback((dir: 1 | -1) => {
    const root = document.documentElement;
    const pinned = root.classList.contains("js") && !root.classList.contains("rm");
    const vh = window.innerHeight;
    const ys: number[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("[data-scene]")) {
      if (el.classList.contains("open__stage")) {
        const wrap = el.parentElement!;
        ys.push(0, docTop(wrap) + (wrap.offsetHeight - vh) * 0.82);
      } else if (el.classList.contains("screen") && pinned) {
        continue;
      } else if (el.classList.contains("card")) {
        ys.push(docTop(el.parentElement!));
      } else {
        ys.push(Math.max(0, docTop(el) - vh * 0.16));
      }
    }
    ys.sort((a, b) => a - b);
    const now = window.scrollY;
    const to = dir > 0 ? ys.find((y) => y > now + 12) : [...ys].reverse().find((y) => y < now - 12);
    if (to !== undefined) window.scrollTo({ top: to, behavior: reduced() ? "auto" : "smooth" });
  }, []);

  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: docTop(el), behavior: reduced() ? "auto" : "smooth" });
  };

  // Commentary preference and "previously on", read once.
  useEffect(() => {
    try {
      if (localStorage.getItem(CC_KEY) === "off") setCc(false);
      const last = localStorage.getItem(LAST_KEY);
      const today = new Date().toISOString().slice(0, 10);
      if (last) {
        const items = previously.filter((p) => p.date > last);
        if (items.length) setRecap({ since: last, items });
        else if (last !== today) setRecap({ since: last, items: [] });
      }
      localStorage.setItem(LAST_KEY, today);
    } catch {}
  }, []);

  // The director: what is on screen, where the playhead is, how far each
  // season card has arrived.
  useEffect(() => {
    const seasons = Array.from(document.querySelectorAll<HTMLElement>(".season[data-season]"));
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));
    const segEls = Array.from(reel.current!.querySelectorAll<HTMLElement>(".reel__seg"));
    let bounds: { top: number; bottom: number }[] = [];
    let lastEl: HTMLElement | null = null;
    let lastName = "";
    let key = 0;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const el = document
        .elementFromPoint(vw / 2, vh / 2)
        ?.closest<HTMLElement>("[data-scene]");
      if (el) {
        const name = el.dataset.name || "";
        if (el !== lastEl || name !== lastName) {
          lastEl = el;
          lastName = name;
          setActive({ name, stamp: el.dataset.stamp || "", say: el.dataset.say, key: ++key });
        }
      }

      const y = window.scrollY + vh / 2;
      const n = bounds.length;
      let x = 0;
      let cur = -1;
      for (let i = 0; i < n; i++) {
        const b = bounds[i];
        if (y < b.top) {
          x = i / n;
          break;
        }
        cur = i;
        if (y < b.bottom) {
          x = (i + (y - b.top) / (b.bottom - b.top)) / n;
          break;
        }
        x = (i + 1) / n;
      }
      if (head.current && reel.current) {
        head.current.style.transform = `translateX(${(x * reel.current.clientWidth).toFixed(1)}px)`;
      }
      segEls.forEach((s, i) => (s.dataset.watched = String(i <= cur)));

      // The numeral arrives wide and tightens once its card has stopped, over
      // the first stretch of the dwell, so the change happens where it's seen.
      const still = reduced();
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const wrapTop = c.parentElement!.getBoundingClientRect().top;
        const cp = still ? 1 : Math.min(1, Math.max(0, -wrapTop / (vh * 0.42)));
        c.style.setProperty("--cp", cp.toFixed(3));
      }

      if (recapRef.current && window.scrollY > vh * 1.4) setRecap(null);
    };

    const measure = () => {
      bounds = seasons.map((s) => {
        const top = docTop(s);
        return { top, bottom: top + s.offsetHeight };
      });
      tick();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("tone", queue);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
      window.removeEventListener("tone", queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Subtitles wait a beat so a fast scroll doesn't flash every line, then
  // leave once there has been time to read them.
  useEffect(() => {
    setSub((s) => ({ ...s, show: false }));
    if (!cc || !active.say) return;
    const text = active.say;
    const on = setTimeout(() => setSub({ text, show: true }), 380);
    const off = setTimeout(
      () => setSub((s) => ({ ...s, show: false })),
      380 + Math.min(7000, 2600 + text.length * 55),
    );
    return () => {
      clearTimeout(on);
      clearTimeout(off);
    };
  }, [active.key, active.say, cc]);

  // Play: scroll at reading pace until the end, or until the viewer touches
  // anything themselves.
  useEffect(() => {
    playingRef.current = playing;
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const speed = Math.max(55, Math.min(95, window.innerHeight * 0.09));
    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      acc += (speed * dt) / 1000;
      const px = Math.floor(acc);
      if (px) {
        window.scrollBy(0, px);
        acc -= px;
      }
      const end = document.documentElement.scrollHeight - window.innerHeight - 2;
      if (window.scrollY >= end) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const stop = (e: Event) => {
      if (e.target instanceof Element && e.target.closest(".deck, .reel")) return;
      setPlaying(false);
    };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("pointerdown", stop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("pointerdown", stop);
    };
  }, [playing]);

  // YouTube's keys: K plays, C captions, J and L skip.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest?.("input, textarea, select, [contenteditable='true']")) return;
      const k = e.key.toLowerCase();
      if (k === "k") setPlaying((p) => !p);
      else if (k === "c") toggleCc();
      else if (k === "j") skip(-1);
      else if (k === "l") skip(1);
      else if (playingRef.current) setPlaying(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, toggleCc]);

  return (
    <>
      <div className="deck" role="group" aria-label="Player">
        <button
          type="button"
          className="deck__btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause (K)" : "Play the series (K)"}
          title={playing ? "Pause (K)" : "Play the series (K)"}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <span className="deck__stamp">{active.stamp}</span>
        <span className="deck__scene">{active.name}</span>
        <button
          type="button"
          className="deck__btn deck__cc"
          onClick={toggleCc}
          aria-pressed={cc}
          aria-label="Commentary (C)"
          title="Commentary (C)"
        >
          CC
        </button>
      </div>

      <div ref={reel} className="reel" role="group" aria-label="Seasons">
        {segs.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`reel__seg${s.blank ? " reel__seg--blank" : ""}`}
            style={{ "--c": s.color } as React.CSSProperties}
            data-label={s.label}
            aria-label={s.label}
            onClick={() => jump(s.id)}
          />
        ))}
        <span ref={head} className="reel__head" aria-hidden="true" />
      </div>

      <div className="subs" aria-hidden="true">
        {sub.text && (
          <span className="subs__line" data-show={sub.show}>
            {sub.text}
          </span>
        )}
      </div>

      {recap && (
        <aside className="prev" aria-label="Previously">
          <div className="prev__head">
            <span>Previously on Pari Goyal</span>
            <button
              type="button"
              className="prev__close"
              onClick={() => setRecap(null)}
              aria-label="Close"
            >
              ×
            </button>
          </div>
          {recap.items.length ? (
            <>
              <p>You were last here on {fmt(recap.since)}. Since then:</p>
              <ul style={{ marginTop: 10 }}>
                {recap.items.map((i) => (
                  <li key={i.date + i.text}>
                    <span className="prev__date">{fmt(i.date)}</span>
                    <span>{i.text}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>Nothing new since you were here on {fmt(recap.since)}.</p>
          )}
        </aside>
      )}
    </>
  );
}
