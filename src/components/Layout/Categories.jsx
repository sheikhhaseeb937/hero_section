// import React from 'react';

// const categories = [
//   {
//     title: 'Wallets',
//     image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
//   },
//   {
//     title: 'Bags',
//     image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
//   },
//   {
//     title: 'Backpacks',
//     image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800&auto=format&fit=crop',
//   },
// ];

// const CategorySection = () => {
//   return (
//     <section className="bg-stone-50 py-16 px-6">
//       {/* Header Section */}
//       <div className="max-w-7xl mx-auto text-center mb-12">
//         <h2 className="text-4xl md:text-5xl font-semibold tracking-wide text-stone-900 mb-4">
//           Our Categories
//         </h2>
//         <p className="text-stone-600 max-w-2xl mx-auto  tracking-wide">
//           Lorem Ipsum is simply dummy text of the printing and typesetting industry.
//           Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
//         </p>
//       </div>

//       {/* Grid Container */}
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
//         {categories.map((item, index) => (
//           <div
//             key={index}
//             className="relative h-[450px] rounded-3xl overflow-hidden group shadow-lg"
//           >
//             {/* Image */}
//             <img
//               src={item.image}
//               alt={item.title}
//               className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//             />

//             {/* Dark Overlay for readability */}
//             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

//             {/* Content */}
//             <div className="absolute top-8 left-8">
//               <span className="text-white/80 uppercase  text-xs font-semibold tracking-wide block mb-2">
//                 Categories
//               </span>
//               <h3 className="text-white text-3xl font-serif font-bold tracking-wide ">
//                 {item.title}
//               </h3>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default CategorySection;

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";

import BackgroundDecor from "../../components/common/slider/BackgroundDecor.jsx";
import StitchDivider from "../../components/common/slider/StitchDivider.jsx";

import img1 from "../../assets/logoimg/Img1.webp";
import img2 from "../../assets/logoimg/Img2.webp";
import img3 from "../../assets/logoimg/Img3.webp";
import img4 from "../../assets/logoimg/Img4.webp";
import img5 from "../../assets/logoimg/Img5.webp";
import img6 from "../../assets/logoimg/Img6.webp";

// Category data — swap copy/counts for your live catalogue numbers.
const categories = [
  {
    img: img1,
    tag: "Men's Bags",
    description: "Structured totes and briefcases built for daily carry.",
    count: 12,
  },
  {
    img: img2,
    tag: "Men's Wallets",
    description: "Slim billfolds cut from full-grain calfskin.",
    count: 18,
  },
  {
    img: img3,
    tag: "Ladies Wallets",
    description: "Compact clutches with hand-burnished edges.",
    count: 15,
  },
  {
    img: img4,
    tag: "Ladies Bags",
    description: "Totes and crossbodies shaped for everyday ease.",
    count: 21,
  },
  {
    img: img5,
    tag: "RFID Wallets",
    description: "Card-safe billfolds with built-in signal blocking.",
    count: 9,
  },
  {
    img: img6,
    tag: "Travel Essentials",
    description: "Passport holders and pouches made for the road.",
    count: 14,
  },
];

/**
 * CategoryCard — a single 3D floating category tile.
 *  - pointer-tracked tilt (rotateX/rotateY toward the cursor)
 *  - image zoom on hover
 *  - glassmorphic text panel with a gold accent border that appears on hover
 *  - diagonal "shine" sweep on hover
 *  - staggered idle float so the grid never bobs in unison
 */
function CategoryCard({ category, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 22 });
  const springY = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);

  function handlePointerMove(e) {
    const bounds = cardRef.current?.getBoundingClientRect();
    if (!bounds) return;
    x.set((e.clientX - bounds.left) / bounds.width - 0.5);
    y.set((e.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="[perspective:1400px]"
    >
      <div
        className="animate-float"
        style={{ animationDelay: `${(index % 3) * 0.7}s`, animationDuration: `${6 + (index % 3)}s` }}
      >
        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={handlePointerLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={`group relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-parchment shadow-soft ring-1 transition-shadow duration-500 ${
            hovered ? "shadow-glow ring-brass" : "ring-hairline"
          }`}
        >
          {/* Product image — zooms on hover */}
          <img
            src={category.img}
            alt={`${category.tag} — ${category.description}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Shine sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-full group-hover:opacity-100"
          />

          {/* Gradient wash so text stays legible over any photo */}
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-umber/85 via-umber/25 to-transparent" />

          {/* Glassmorphic content panel */}
          <div
            className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-ivory backdrop-blur-md transition-all duration-500 group-hover:border-brass/50 group-hover:bg-white/15"
            style={{ transform: "translateZ(40px)" }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl leading-tight sm:text-2xl">{category.tag}</h3>
                {/* <p className="mt-1 text-sm text-ivory/85">{category.description}</p> */}
              </div>
              <Chip
                label={`${category.count} pieces`}
                size="small"
                sx={{
                  bgcolor: "rgba(255,255,255,0.15)",
                  color: "#FAFAF7",
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: "0.65rem",
                  flexShrink: 0,
                }}
              />
            </div>

            <StitchDivider className="mt-3" width={36} />

            <Button
              variant="text"
              endIcon={
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              sx={{
                mt: 1.5,
                px: 0,
                color: "#FAFAF7",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                "& .MuiButton-endIcon": {
                  transition: "transform 0.35s ease",
                },
                "&:hover .MuiButton-endIcon": {
                  transform: "translateX(4px)",
                },
                "&:hover": { bgcolor: "transparent", color: "#B08D57" },
              }}
            >
              Explore Collection
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ZoomCard() {
  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-24 sm:px-10 lg:px-16" aria-label="Shop by category">
      <BackgroundDecor />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            Shop by Category
          </span>
          <StitchDivider className="mx-auto mt-4" />
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-umber sm:text-5xl">
            Our Categories
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone sm:text-lg">
            Six collections, one standard: full-grain hides, hand-finished
            edges, and hardware built to outlast the bag it's attached to.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard key={category.tag} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
