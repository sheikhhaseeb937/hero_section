/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Design tokens — SB Leather Goods
        ivory: "#FAFAF7",     // page background, cool-white (not the clichéd warm cream)
        parchment: "#F3F1EC", // secondary surface
        umber: "#241A13",     // near-black espresso — primary text / ink
        saddle: "#8A5A34",    // core leather brown, used for imagery grounding only
        tan: "#A9754A",       // muted accent — CTAs, small marks (used sparingly)
        brass: "#B08D57",     // metallic micro-accent — stars, hairline highlights
        hairline: "#E4DFD5",  // borders / dividers
        stone: "#6B6459",     // secondary text
      },
      fontFamily: {
        display: ["'Newsreader'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 30px 60px -20px rgba(36, 26, 19, 0.25)",
        glow: "0 0 80px -10px rgba(176, 141, 87, 0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
