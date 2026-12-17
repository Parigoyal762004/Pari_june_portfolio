import { credits, interval, nextSeason, person, specials } from "@/lib/content";
import { Out } from "./Icons";
import Still from "./Still";
import { pad } from "./Season";

/** The Hindi film interval, where the year turns from jobs to ZERO. */
export function Interval() {
  return (
    <section
      className="interval"
      id="interval"
      data-fg="#eeede7"
      data-bg="#121212"
      data-scene=""
      data-stamp={interval.stamp}
      data-say={interval.say}
      data-name="Interval"
    >
      <h2 className="interval__en">{interval.en}</h2>
      <p className="interval__hi" lang="hi">
        {interval.hi}
      </p>
      <p className="sr-only">Pari&apos;s commentary: {interval.say}</p>
    </section>
  );
}

export function Specials() {
  return (
    <section
      className="specials"
      id="specials"
      data-fg="#151515"
      data-bg="#ebeae4"
      data-scene=""
      data-stamp={specials.stamp}
      data-say={specials.say}
      data-name={specials.title}
    >
      <div className="specials__head">
        <h2 className="specials__title">{specials.title}</h2>
        <p className="specials__intro">{specials.intro}</p>
      </div>
      <ol className="specials__list">
        {specials.items.map((s) => (
          <li key={s.name} className="special">
            <h3 className="special__name">
              {s.name}
              <span className="special__when">{s.when}</span>
            </h3>
            <div className="special__body">
              <p className="special__text">{s.text}</p>
              {s.link && (
                <p className="special__link">
                  <a className="u" href={s.link.href} target="_blank" rel="noopener">
                    {s.link.label}
                    <Out />
                  </a>
                </p>
              )}
              {s.still && <Still src={s.still.src} alt={s.still.alt} />}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * Season six is an empty storyboard frame with the numeral in outline. The
 * credits slide up over it the way pages slide over every other card.
 */
export function NextSeason() {
  const blank = { "--c": "#f6f6f2", "--on": "#151515", "--accent": "#151515" } as React.CSSProperties;
  return (
    <section className="season" id={nextSeason.id} data-season={nextSeason.n} style={blank}>
      <div
        className="card card--blank"
        data-fg="#151515"
        data-bg="#f6f6f2"
        data-scene=""
        data-stamp={nextSeason.stamp}
        data-say={nextSeason.say}
        data-name={`Season ${nextSeason.n}  ${nextSeason.title}`}
      >
        <div className="card__top">
          <span>{nextSeason.name}</span>
          <span>{nextSeason.span}</span>
        </div>
        <div className="card__main">
          <p className="card__num" aria-hidden="true">
            {pad(nextSeason.n)}
          </p>
          <div className="card__side">
            <h2 className="card__title">
              <span className="sr-only">Season {nextSeason.n}: </span>
              {nextSeason.title}
            </h2>
            <p className="next__body">{nextSeason.body}</p>
            {nextSeason.link && (
              <p className="next__more">
                <a className="u" href={nextSeason.link.href} target="_blank" rel="noopener noreferrer">
                  {nextSeason.link.label} &rarr;
                </a>
              </p>
            )}
            {nextSeason.invite && <p className="next__body next__invite">{nextSeason.invite}</p>}
            <a className="next__mail u" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <p className="next__more">
              <span>
                About ZERO:{" "}
                <a className="u" href={`mailto:${person.zeroEmail}`}>
                  {person.zeroEmail}
                </a>
              </span>
            </p>
          </div>
        </div>
      </div>
      <Credits />
    </section>
  );
}

function Credits() {
  return (
    <footer
      className="credits"
      data-fg="#eeede7"
      data-bg="#121212"
      data-scene=""
      data-stamp={credits.stamp}
      data-name="End credits"
    >
      <dl className="credits__list">
        {credits.rows.map((r) => (
          <div key={r.role} className="credits__row">
            <dt className="credits__role">{r.role}</dt>
            <dd className="credits__names">
              {r.names.map((n) => (
                <span key={n} style={{ display: "block" }}>
                  {n}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <nav className="credits__links" aria-label="Elsewhere">
        <a className="u" href={`mailto:${person.email}`}>
          Email
        </a>
        <a className="u" href={person.linkedin} target="_blank" rel="noopener">
          LinkedIn
          <Out />
        </a>
        <a className="u" href={person.github} target="_blank" rel="noopener">
          GitHub
          <Out />
        </a>
        <a className="u" href={person.zero} target="_blank" rel="noopener">
          zero4genz.in
          <Out />
        </a>
        <a className="u" href={person.resume} target="_blank" rel="noopener">
          Resume
        </a>
      </nav>
      <p className="credits__end">FADE OUT.</p>
    </footer>
  );
}
