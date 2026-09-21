import type { CSSProperties } from "react";
import type { Season as SeasonT } from "@/lib/content";
import Scene from "./Scene";

export const pad = (n: number) => String(n).padStart(2, "0");

export function seasonStyle(s: { color: string; on: string; accent: string }) {
  return { "--c": s.color, "--on": s.on, "--accent": s.accent } as CSSProperties;
}

/**
 * A season is a title card that holds still and the pages that slide up over
 * it. The card is sticky inside its own section, so it lets go when the
 * season ends and the next card rises in its place.
 */
export default function Season({ season }: { season: SeasonT }) {
  return (
    <section
      className="season"
      id={season.id}
      data-season={season.n}
      style={seasonStyle(season)}
    >
      <div
        className="card"
        data-fg={season.on}
        data-bg={season.color}
        data-scene=""
        data-stamp={season.episodes[0]?.stamp}
        data-say={season.say}
        data-name={`Season ${season.n}  ${season.title}`}
      >
        <div className="card__top">
          <span>{season.name}</span>
          {season.super && <span className="card__super">{season.super}</span>}
          <span>{season.span}</span>
        </div>
        <div className="card__main">
          <p className="card__num" aria-hidden="true">
            {pad(season.n)}
          </p>
          <div className="card__side">
            <h2 className="card__title">
              <span className="sr-only">
                Season {season.n}, {season.name}, {season.span}:{" "}
              </span>
              {season.title}
            </h2>
            <ol className="card__eps" aria-label="Episodes">
              {season.episodes.map((e) => (
                <li key={e.code}>
                  <span>{e.code.slice(2)}</span>
                  {e.title}
                </li>
              ))}
            </ol>
          </div>
        </div>
        {season.say && <p className="sr-only">Pari&apos;s commentary: {season.say}</p>}
      </div>
      <div className="pages" data-fg="#151515" data-bg="#f6f6f2">
        {season.episodes.map((e) => (
          <Scene key={e.code} ep={e} />
        ))}
      </div>
    </section>
  );
}
