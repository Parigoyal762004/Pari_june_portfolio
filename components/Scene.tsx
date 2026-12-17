import Link from "next/link";
import type { Episode, Script } from "@/lib/content";
import { Out } from "./Icons";
import Still from "./Still";

export function ScriptBlock({ block }: { block: Script }) {
  if (block.kind === "p") return <p>{block.text}</p>;
  if (block.kind === "insert") {
    return (
      <figure className="insert">
        <p className="insert__label">{block.label}</p>
        <p className="insert__figure">{block.figure}</p>
        <figcaption className="insert__caption">{block.caption}</figcaption>
      </figure>
    );
  }
  return (
    <blockquote className="dialogue">
      <p className="dialogue__who">{block.who}</p>
      <p className="dialogue__line">{block.text}</p>
    </blockquote>
  );
}

export default function Scene({ ep }: { ep: Episode }) {
  return (
    <article
      className="scene"
      id={ep.code.toLowerCase()}
      data-scene=""
      data-stamp={ep.stamp}
      data-say={ep.say}
      data-name={`${ep.code}  ${ep.title}`}
    >
      <p className="scene__slug">
        <span className="scene__no">{ep.code}</span>
        <span className="scene__heading">{ep.slug}</span>
        <span className="scene__no" aria-hidden="true">
          {ep.code}
        </span>
      </p>
      <h3 className="scene__title">{ep.title}</h3>
      <p className="scene__meta">
        {ep.when}
        {ep.role && (
          <>
            <br />
            {ep.role}
          </>
        )}
      </p>
      <div className="scene__script">
        {ep.script.map((b, i) => (
          <ScriptBlock key={i} block={b} />
        ))}
      </div>
      {ep.still && <Still {...ep.still} />}
      {ep.stack && <p className="scene__stack">{ep.stack.join(", ")}</p>}
      {(ep.episode || ep.link || ep.more) && (
        <p className="scene__links">
          {ep.episode && (
            <Link className="u" href={`/episodes/${ep.episode}`}>
              The full episode
            </Link>
          )}
          {ep.link && (
            <a className="u" href={ep.link.href} target="_blank" rel="noopener">
              {ep.link.label}
              <Out />
            </a>
          )}
          {ep.more?.map((l) => (
            <a key={l.href} className="u" href={l.href} target="_blank" rel="noopener">
              {l.label}
              <Out />
            </a>
          ))}
        </p>
      )}
      {ep.say && <p className="sr-only">Pari&apos;s commentary: {ep.say}</p>}
    </article>
  );
}
