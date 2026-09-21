import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Out } from "@/components/Icons";
import { seasonStyle } from "@/components/Season";
import TopBar from "@/components/TopBar";
import { episodes, getEpisode, seasons } from "@/lib/content";

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ep = getEpisode(params.slug);
  if (!ep) return {};
  return {
    title: ep.title,
    description: ep.description,
    alternates: { canonical: `/episodes/${ep.slug}` },
    openGraph: { title: `${ep.title} | Pari Goyal`, description: ep.description },
  };
}

export default function EpisodePage({ params }: { params: { slug: string } }) {
  const ep = getEpisode(params.slug);
  if (!ep) notFound();
  const season = seasons.find((s) => s.n === ep.season)!;
  const i = episodes.indexOf(ep);
  const next = episodes[(i + 1) % episodes.length];
  const nextSeason = seasons.find((s) => s.n === next.season)!;

  return (
    <>
      <TopBar back />
      <main>
        <header className="ep-head" data-fg={season.on} data-bg={season.color} style={seasonStyle(season)}>
          <p className="ep-head__code">
            {ep.code}, season {season.n}, {season.name.toLowerCase()}
          </p>
          <h1 className="ep-head__title">{ep.title}</h1>
          <p className="ep-head__meta">
            {ep.slugLine}
            <br />
            {ep.when}
            <br />
            {ep.role}
          </p>
        </header>

        <div className="ep-body" data-fg="#151515" data-bg="#f6f6f2" style={seasonStyle(season)}>
          {ep.quote && (
            <section className="scene">
              <blockquote className="dialogue" style={{ marginTop: 0 }}>
                <p className="dialogue__who">{ep.quote.who}</p>
                <p className="dialogue__line">{ep.quote.text}</p>
              </blockquote>
            </section>
          )}
          {ep.sections.map((s) => (
            <section key={s.heading} className="scene">
              <h2 className="scene__title">{s.heading}</h2>
              <div className="scene__script">
                {s.body?.map((b) => <p key={b}>{b}</p>)}
                {s.list && (
                  <ul className="ep-list scene__listed">
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
          <section className="scene">
            <p className="scene__stack">{ep.stack.join(", ")}</p>
            {ep.links && (
              <p className="scene__links">
                {ep.links.map((l) => (
                  <a key={l.href} className="u" href={l.href} target="_blank" rel="noopener">
                    {l.label}
                    <Out />
                  </a>
                ))}
              </p>
            )}
          </section>
        </div>

        <Link href={`/episodes/${next.slug}`} className="ep-next" data-fg={nextSeason.on} data-bg={nextSeason.color} style={seasonStyle(nextSeason)}>
          <p className="ep-next__label">Next episode, {next.code}</p>
          <p className="ep-next__title">{next.title}</p>
        </Link>
      </main>
    </>
  );
}
