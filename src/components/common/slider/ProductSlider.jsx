import { useRef, useState, useId } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Autoplay, Pagination, Keyboard, A11y } from "swiper/modules";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/pagination";

import products from "../../../../products.js";
import StitchDivider from "./StitchDivider.jsx";

/**
 * SlideCard — a single product panel. Handles:
 *  - pointer-tracked 3D tilt on hover (rotateX/rotateY toward the cursor)
 *  - image swap on hover (base shot -> detail shot, cross-faded)
 *  - a soft blurred "contact shadow" that deepens under hover
 */
function SlideCard({ product }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

  function handlePointerMove(e) {
    const bounds = cardRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const px = (e.clientX - bounds.left) / bounds.width - 0.5;
    const py = (e.clientY - bounds.top) / bounds.height - 0.5;
    x.set(px);
    y.set(py);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center [perspective:1200px]">
      {/* Contact shadow / glow beneath the card */}
      <div
        className={`absolute bottom-2 left-1/2 h-10 w-[78%] -translate-x-1/2 rounded-full bg-umber/25 blur-2xl transition-all duration-500 ${
          hovered ? "opacity-70 scale-105" : "opacity-40 scale-95"
        }`}
        aria-hidden="true"
      />

      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative aspect-[4/5] w-[78%] max-w-[320px] overflow-hidden rounded-[1.75rem] bg-parchment shadow-soft ring-1 ring-hairline transition-shadow duration-500 hover:shadow-glow sm:w-[70%]"
      >
        {/* Base image */}
        <img
          src={product.image}
          alt={`${product.name} — ${product.category}, ${product.description}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            hovered ? "opacity-0" : "opacity-100"
          }`}
        />
        {/* Hover / detail image swap */}
        <img
          src={product.imageHover}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full scale-110 object-cover transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Gradient wash for legible label */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-umber/70 via-umber/10 to-transparent" />

        {/* Index number — hot-stamped batch-number reference */}
        <span className="absolute left-4 top-4 font-mono text-[11px] tracking-wider text-ivory/85">
          {product.index}
        </span>

        {/* Product label */}
        <div className="absolute inset-x-4 bottom-4 text-ivory">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/70">
            {product.category}
          </p>
          <h3 className="mt-1 font-display text-xl leading-tight">{product.name}</h3>
          <p className="mt-0.5 text-sm text-ivory/85">{product.price}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProductSlider() {
  const stageRef = useRef(null);
  const swiperRef = useRef(null);
  const uid = useId();

  // Whole-stage mouse parallax — subtler than per-card tilt, reacts to
  // pointer position across the entire slider region.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const parallaxSpringX = useSpring(px, { stiffness: 60, damping: 18 });
  const parallaxSpringY = useSpring(py, { stiffness: 60, damping: 18 });
  const stageRotateY = useTransform(parallaxSpringX, [-0.5, 0.5], [-4, 4]);
  const stageRotateX = useTransform(parallaxSpringY, [-0.5, 0.5], [3, -3]);
  const stageTranslateX = useTransform(parallaxSpringX, [-0.5, 0.5], [-8, 8]);

  function handleStageMove(e) {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    px.set((e.clientX - bounds.left) / bounds.width - 0.5);
    py.set((e.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handleStageLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handleStageMove}
      onPointerLeave={handleStageLeave}
      className="relative mx-auto w-full max-w-md [perspective:1600px]"
    >
      {/* Frame accent echoing the stitched seam */}
      <div className="pointer-events-none absolute -inset-6 hidden rounded-[2.5rem] border border-dashed border-hairline sm:block" />

      <motion.div
        style={{ rotateX: stageRotateX, rotateY: stageRotateY, x: stageTranslateX }}
        className="relative"
      >
        {/* Floating idle animation wraps the whole slider */}
        <div className="animate-float">
          <Swiper
            modules={[EffectCards, Autoplay, Pagination, Keyboard, A11y]}
            effect="cards"
            grabCursor
            rewind
            keyboard={{ enabled: true }}
            autoplay={{ delay: 3600, disableOnInteraction: false, pauseOnMouseEnter: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            pagination={{ clickable: true }}
            cardsEffect={{ slideShadows: false, perSlideRotate: 3, perSlideOffset: 10 }}
            className="sb-swiper !h-[420px] sm:!h-[460px]"
            aria-label="Featured leather goods"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="!h-full">
                <SlideCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </motion.div>

      {/* Custom navigation, styled to match the brand rather than Swiper defaults */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          type="button"
          aria-label="Previous product"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-white text-umber transition-colors hover:border-brass hover:text-brass"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <StitchDivider width={40} />
        <button
          onClick={() => swiperRef.current?.slideNext()}
          type="button"
          aria-label="Next product"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-white text-umber transition-colors hover:border-brass hover:text-brass"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <p className="sr-only" id={uid}>
        Use the arrow buttons or keyboard arrow keys to browse featured products.
      </p>
    </div>
  );
}
