/**
 * A real screenshot of the live thing, in a plain browser frame. When there
 * is a full-page reel, the page scrolls itself slowly inside the frame, the
 * way a camera pans down a set.
 */
export default function Still({
  src,
  reel,
  alt,
  url,
  badge,
}: {
  src: string;
  reel?: string;
  alt: string;
  url?: string;
  badge?: string;
}) {
  return (
    <figure className={`still${reel ? " still--reel" : ""}`}>
      {url && (
        <figcaption className="still__bar">
          <span className="still__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="still__url">{url}</span>
        </figcaption>
      )}
      <div className="still__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="still__img" src={reel ?? src} alt={alt} loading="lazy" decoding="async" />
        {badge && <span className="still__badge">{badge}</span>}
      </div>
    </figure>
  );
}
