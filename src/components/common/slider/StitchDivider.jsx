/**
 * StitchDivider — the page's signature motif.
 * A hand-stitched saddle-stitch line, the one visual detail every wallet,
 * belt and bag in the catalogue shares. Used sparingly: under the eyebrow
 * badge, and framing the slider stage.
 */
export default function StitchDivider({ className = "", width = 64 }) {
  return (
    <svg
      className={className}
      width={width}
      height="8"
      viewBox={`0 0 ${width} 8`}
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="4"
        x2={width}
        y2="4"
        stroke="#B08D57"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
    </svg>
  );
}
