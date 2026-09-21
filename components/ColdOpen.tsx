"use client";

import { useEffect, useRef } from "react";
import { coldOpen, person, titleCard } from "@/lib/content";

const INK = [21, 21, 21];
const LIGHT = [238, 237, 231];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;

/**
 * Page one of the script. On scroll the page holds still, the character's
 * name lifts off it, the room goes dark, and the name becomes the title.
 * It is the only animation on the site that plays without being asked for.
 */
export default function ColdOpen() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const deva = useRef<HTMLParagraphElement>(null);
  const line = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js") || root.classList.contains("rm")) return;

    const from = { x: 0, y: 0, s: 1 };
    let dark = false;
    let raf = 0;

    const render = () => {
      raf = 0;
      const w = wrap.current!;
      const r = w.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? clamp(-r.top / travel) : 0;

      const lift = easeOut(span(p, 0.05, 0.3));
      page.current!.style.opacity = String(1 - lift);
      page.current!.style.transform = `translateY(${-lift * 5}vh)`;

      const shade = easeInOut(span(p, 0.16, 0.5));
      backdrop.current!.style.opacity = String(shade);

      const grow = easeInOut(span(p, 0.14, 0.7));
      const t = title.current!;
      t.style.opacity = String(span(p, 0.04, 0.12));
      t.style.color = mix(INK, LIGHT, shade);
      const s = from.s + (1 - from.s) * grow;
      t.style.transform = `translate(${from.x * (1 - grow)}px, ${from.y * (1 - grow)}px) scale(${s})`;

      const after = easeOut(span(p, 0.64, 0.86));
      for (const el of [deva.current!, line.current!]) {
        el.style.opacity = String(after);
        el.style.transform = `translateY(${(1 - after) * 14}px)`;
      }

      // The stage is one element for the whole pin, so it changes what it
      // reports once the room is dark: the title's colour, name and line.
      const nowDark = shade > 0.5;
      if (nowDark !== dark) {
        dark = nowDark;
        const st = stage.current!;
        st.dataset.fg = dark ? "#eeede7" : "#151515";
        st.dataset.bg = dark ? "#121212" : "#f6f6f2";
        st.dataset.name = dark ? person.name : "Cold open";
        if (dark) st.dataset.say = titleCard.say;
        else delete st.dataset.say;
        window.dispatchEvent(new Event("tone"));
      }
    };

    // Where the name sits in the script, relative to where the title rests.
    const measure = () => {
      const t = title.current!;
      const pg = page.current!;
      const keepT = t.style.transform;
      const keepP = pg.style.transform;
      t.style.transform = "none";
      pg.style.transform = "none";
      const tr = t.getBoundingClientRect();
      const nr = name.current!.getBoundingClientRect();
      t.style.transform = keepT;
      pg.style.transform = keepP;
      if (!tr.width) return;
      from.s = nr.width / tr.width;
      from.x = nr.left + nr.width / 2 - (tr.left + tr.width / 2);
      from.y = nr.top + nr.height / 2 - (tr.top + tr.height / 2);
      render();
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(stage.current!);
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={wrap} className="open" id="open" aria-label="Cold open">
      <div
        ref={stage}
        className="open__stage"
        data-fg="#151515"
        data-bg="#f6f6f2"
        data-scene=""
        data-stamp="Now"
        data-name="Cold open"
      >
        <div ref={page} className="open__page">
          <div className="script">
            <p>{coldOpen.fadeIn}</p>
            <p>{coldOpen.slug}</p>
            <p>
              <span ref={name} className="script__name">
                {coldOpen.name}
              </span>
              {coldOpen.intro}
            </p>
            {coldOpen.action.map((a) => (
              <p key={a}>{a}</p>
            ))}
            <p className="script__character">{coldOpen.character}</p>
            <p className="script__paren">{coldOpen.paren}</p>
            <p className="script__line">{coldOpen.line}</p>
            <p className="script__cut">{coldOpen.cut}</p>
          </div>
        </div>

        <div
          className="screen"
          data-fg="#eeede7"
          data-bg="#121212"
          data-scene=""
          data-stamp="Now"
          data-say={titleCard.say}
          data-name={person.name}
        >
          <div ref={backdrop} className="screen__backdrop" aria-hidden="true" />
          <div className="screen__inner">
            <h1 ref={title} className="screen__title">
              {person.name}
            </h1>
            <p ref={deva} className="screen__deva" lang="hi">
              {person.deva}
            </p>
            <p ref={line} className="screen__line">
              {titleCard.line}
              <br />
              {titleCard.span}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
