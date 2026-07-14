import { motion } from "framer-motion";
import Button from "@mui/material/Button";

import StitchDivider from "./StitchDivider.jsx";
import TrustBadges from "./TrustBadges.jsx";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroContent() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex max-w-xl flex-col items-start text-left"
    >
      {/* Premium badge */}
      <motion.div
        variants={item}
        className="flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-4 py-1.5 backdrop-blur-sm"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brass" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
          Full-Grain · Hand-Finished Since 2011
        </span>
      </motion.div>

      <motion.div variants={item}>
        <StitchDivider className="mt-5" />
      </motion.div>

      {/* Headline */}
      <motion.h1
        variants={item}
        className="mt-5 font-display text-[2.75rem] font-medium leading-[1.08] text-umber sm:text-5xl lg:text-[3.4rem]"
      >
        Leather goods built to
        <br />
        <span className="italic text-tan">age better than new.</span>
      </motion.h1>

      {/* Description */}
      <motion.p variants={item} className="mt-6 max-w-md text-base leading-relaxed text-stone sm:text-lg">
        Wallets, bags, belts and gift sets cut from full-grain hides and
        finished by hand in small batches — made to soften, darken, and
        improve with every year you carry them.
      </motion.p>

      {/* CTAs */}
      <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button
          variant="contained"
          disableElevation
          size="large"
          sx={{
            bgcolor: "#241A13",
            color: "#FAFAF7",
            px: 4,
            py: 1.4,
            fontSize: "0.95rem",
            borderRadius: "999px",
            "&:hover": { bgcolor: "#3a2a1d" },
          }}
        >
          Shop Now
        </Button>
        <Button
          variant="outlined"
          size="large"
          sx={{
            borderColor: "#E4DFD5",
            color: "#241A13",
            px: 4,
            py: 1.4,
            fontSize: "0.95rem",
            borderRadius: "999px",
            "&:hover": { borderColor: "#B08D57", bgcolor: "rgba(176,141,87,0.06)" },
          }}
        >
          Explore Collection
        </Button>
      </motion.div>

      {/* Trust badges */}
      <motion.div variants={item} className="mt-10 w-full border-t border-hairline pt-6">
        <TrustBadges />
      </motion.div>
    </motion.div>
  );
}
