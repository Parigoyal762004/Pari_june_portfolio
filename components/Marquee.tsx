/**
 * Seamless scrolling strip. The list is rendered twice and the track slides
 * exactly -50%, so the second copy lands where the first began and the loop
 * has no visible seam. Pauses on hover and on keyboard focus, and the
 * animation is switched off entirely under prefers-reduced-motion, where it
 * degrades to a plain horizontally scrollable row.
 */
export default function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const run = [...items, ...items];

  return (
    <div className={`marquee group relative flex overflow-hidden ${className}`}>
      {/* role="list" sits on the element that directly contains the items —
          an unlabelled wrapper in between severs the list relationship. The
          second copy is decoration, so it's hidden from assistive tech and
          the list reads once. */}
      <div
        role="list"
        aria-label="Tools and technologies"
        className="marquee-track flex w-max shrink-0 items-center"
      >
        {run.map((item, i) => (
          <span
            key={`${item}-${i}`}
            role={i < items.length ? "listitem" : undefined}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="flex shrink-0 items-center gap-6 px-6 font-display text-[clamp(1.1rem,2.4vw,1.6rem)] text-ink/70"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-coral/60" aria-hidden="true" />
          </span>
        ))}
      </div>

      {/* Fade the strip into the page rather than clipping it mid-word. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper to-transparent" />
    </div>
  );
}
