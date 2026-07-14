import { motion } from "framer-motion";

/**
 * Ambient, monochrome backdrop: two blurred radial fields and a faint
 * stitch-dash arc. Everything sits well under the content in contrast and
 * opacity — texture, not decoration competing for attention.
 */
export default function BackgroundDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory to-parchment/60" />

      {/* Large soft circle, upper right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-tan/[0.07] blur-3xl"
      />

      {/* Smaller warm circle, lower left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brass/[0.08] blur-3xl"
      />

      {/* Faint stitched arc, purely textural */}
      <svg
        className="absolute left-1/2 top-0 h-full w-full -translate-x-1/2 opacity-[0.05]"
        viewBox="0 0 1440 800"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
      >
        <path
          d="M-100 650 C 400 500, 1000 500, 1540 680"
          stroke="#241A13"
          strokeWidth="2"
          strokeDasharray="10 9"
          strokeLinecap="round"
        />
      </svg>

      {/* Hairline frame, mirrors a stitched seam edge along the viewport */}
      <div className="absolute inset-x-6 top-6 hidden h-[calc(100%-3rem)] rounded-[2.5rem] border border-hairline/70 md:block" />
    </div>
  );
}
