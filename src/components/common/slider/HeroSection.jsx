import { ThemeProvider, CssBaseline } from "@mui/material";
import { motion } from "framer-motion";

import muiTheme from "../../../..//muiTheme.js";
import BackgroundDecor from "./BackgroundDecor.jsx";
import ProductSlider from "./ProductSlider.jsx";
import HeroContent from "./HeroContent.jsx";

export default function HeroSection() {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <section
        className="relative flex min-h-screen items-center overflow-hidden bg-ivory px-6 py-20 sm:px-10 lg:px-16"
        aria-label="SB Leather Goods introduction"
      >
        <BackgroundDecor />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Right: interactive product slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-2"
          >
            <ProductSlider />
          </motion.div>

          {/* Left: headline, copy, CTAs, trust badges */}
          <div className="order-1 flex justify-center lg:order-1 lg:justify-start">
            <HeroContent />
          </div>
        </div>
      </section>
    </ThemeProvider>
  );
}
