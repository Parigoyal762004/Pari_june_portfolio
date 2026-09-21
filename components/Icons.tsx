// Anek and Courier Prime have no arrow glyphs, so a fallback font would draw
// them. These are drawn to sit on the text baseline instead.

export function Out() {
  return (
    <svg
      aria-hidden="true"
      width="0.7em"
      height="0.7em"
      viewBox="0 0 12 12"
      style={{ marginLeft: "0.3em", verticalAlign: "0.02em" }}
    >
      <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Play() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12">
      <path d="M2.5 1.2v9.6L10.4 6z" />
    </svg>
  );
}

export function Pause() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12">
      <path d="M2.2 1.2h2.7v9.6H2.2zM7.1 1.2h2.7v9.6H7.1z" />
    </svg>
  );
}
