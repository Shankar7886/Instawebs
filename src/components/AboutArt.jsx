import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PRODUCTS } from "../data/products";
import { ProductMark } from "./ui";

// The company mark drawn as paths so it can animate in.
const FRAME_D = "M100,100 L50,100 L50,97.56 L97.56,97.56 L97.56,2.44 L2.44,2.44 L2.44,50 L0,50 L0,0 L100,0 Z";
const GLYPH =
  "M 72.2 -219.73 L 21.97 -219.73 L 21.97 -200.9 L 36.1 -200.9 L 36.1 -18.83 L 21.97 -18.83 L 21.97 0 L 72.2 0 L 72.2 -18.83 L 58.07 -18.83 L 58.07 -200.9 L 72.2 -200.9 Z";

const NODE_SLUGS = ["hubspot-crm", "slack", "notion", "shopify", "zendesk", "asana", "xero", "gusto"];
// Positions in a 600×600 box: an inner and an outer ring.
const NODES = [
  [300, 72], [503, 170], [528, 392], [372, 534], [150, 520], [62, 330], [110, 135], [556, 282],
].map(([x, y], i) => ({ x, y, product: PRODUCTS.find((p) => p.slug === NODE_SLUGS[i]) || PRODUCTS[i] }));

export function ConnectionArt() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 80, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 80, damping: 18 });

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[34rem] [perspective:1200px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-hidden="true"
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="absolute inset-0">
        {/* glow */}
        <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-iris-400/50 via-[#f0b8ff]/40 to-aqua-400/50 blur-3xl" />

        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="about-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6d5dfc" />
              <stop offset="1" stopColor="#0caccb" />
            </linearGradient>
            <linearGradient id="about-mark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0b0c17" />
              <stop offset="0.6" stopColor="#383a4d" />
              <stop offset="1" stopColor="#8d90a3" />
            </linearGradient>
          </defs>

          {/* rotating orbit rings */}
          <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
            <circle cx="300" cy="300" r="232" fill="none" stroke="#c9cbe0" strokeDasharray="2 10" />
          </g>
          <circle cx="300" cy="300" r="150" fill="none" stroke="#dcdeeb" />

          {/* connections */}
          {NODES.map((n, i) => {
            const d = `M300,300 L${n.x},${n.y}`;
            return (
              <g key={i}>
                <motion.path
                  d={d}
                  stroke="url(#about-line)"
                  strokeWidth="1.25"
                  strokeOpacity="0.55"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.9 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
                <circle r="3.5" fill="url(#about-line)">
                  <animateMotion dur={`${2.6 + (i % 3) * 0.7}s`} begin={`${1.6 + i * 0.25}s`} repeatCount="indefinite" path={i % 2 ? d : `M${n.x},${n.y} L300,300`} />
                </circle>
              </g>
            );
          })}

          {/* the mark, drawn then filled */}
          <g transform="translate(230 230) scale(1.4)">
            <rect x="-14" y="-14" width="128" height="128" rx="30" fill="white" stroke="#e6e7f0" />
            <motion.path
              d={FRAME_D}
              fill="url(#about-mark)"
              stroke="#0b0c17"
              strokeWidth="1"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 1 }}
              transition={{ pathLength: { duration: 1.2, ease: "easeInOut" }, fillOpacity: { delay: 1, duration: 0.6 } }}
            />
            <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <path transform="translate(49.96 50.83) scale(0.2346) translate(-47.085 109.865)" d={GLYPH} fill="url(#about-mark)" />
            </motion.g>
          </g>
        </svg>

        {/* product nodes */}
        {NODES.map((n, i) => (
          <motion.div
            key={n.product.slug}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 1.2 + i * 0.08 }}
            className="absolute -ml-[22px] -mt-[22px] sm:-ml-[26px] sm:-mt-[26px]"
            style={{ left: `${(n.x / 600) * 100}%`, top: `${(n.y / 600) * 100}%` }}
          >
            <div className="animate-float rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-ink-150" style={{ animationDelay: `${i * -0.7}s` }}>
              <ProductMark product={n.product} size="sm" className="!h-8 !w-8 !shadow-none !ring-0 sm:!h-10 sm:!w-10" />
            </div>
          </motion.div>
        ))}

        {/* floating labels */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute left-[2%] top-[66%] hidden rounded-2xl border border-white bg-white/90 px-3.5 py-2 text-xs shadow-lift backdrop-blur sm:block"
        >
          <span className="block text-ink-400">Connections</span>
          <span className="font-semibold text-ink-950">Teams ↔ the right tools</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="absolute right-[0%] top-[8%] hidden items-center gap-2 rounded-2xl border border-white bg-white/90 px-3.5 py-2 text-xs shadow-lift backdrop-blur sm:flex"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-500" />
          </span>
          <span className="font-semibold text-ink-950">Growing every day</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

// A card that tilts towards the pointer.
export function TiltCard({ children, className = "" }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [5, -5]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 120, damping: 16 });
  return (
    <div className="[perspective:1200px]">
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
          my.set(((e.clientY - r.top) / r.height) * 2 - 1);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
