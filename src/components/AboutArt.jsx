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
        <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-iris-400/50 via-[#efdcbf]/40 to-aqua-400/50 blur-3xl" />

        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="about-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0f766e" />
              <stop offset="1" stopColor="#c3a072" />
            </linearGradient>
            <linearGradient id="about-mark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1a2124" />
              <stop offset="0.6" stopColor="#3c3a35" />
              <stop offset="1" stopColor="#918b80" />
            </linearGradient>
          </defs>

          {/* rotating orbit rings */}
          <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
            <circle cx="300" cy="300" r="232" fill="none" stroke="#cfc9bd" strokeDasharray="2 10" />
          </g>
          <circle cx="300" cy="300" r="150" fill="none" stroke="#dbd6cc" />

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
            <rect x="-14" y="-14" width="128" height="128" rx="30" fill="white" stroke="#e8e4dc" />
            <motion.path
              d={FRAME_D}
              fill="url(#about-mark)"
              stroke="#1a2124"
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

/* ---------- Small animated illustrations for the About page ---------- */

const TEAL = "#0f766e";
const SAND = "#c3a072";

export function ArtConnections() {
  const pts = [[40, 50], [160, 36], [100, 100], [30, 150], [170, 150]];
  const links = [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [3, 4]];
  return (
    <svg viewBox="0 0 200 190" className="h-full w-full" aria-hidden="true">
      {links.map(([a, b], i) => (
        <motion.line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={i < 4 ? TEAL : SAND} strokeWidth="1.5" strokeOpacity=".5"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.12 }} />
      ))}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 2 ? 16 : 10} fill="white" stroke={i === 2 ? TEAL : SAND} strokeWidth="2" />
          <circle cx={x} cy={y} r={i === 2 ? 6 : 4} fill={i === 2 ? TEAL : SAND}>
            <animate attributeName="r" values={i === 2 ? "5;7;5" : "3;5;3"} dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  );
}

export function ArtGrowth() {
  const bars = [44, 70, 96, 128];
  return (
    <svg viewBox="0 0 200 190" className="h-full w-full" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.rect key={i} x={28 + i * 40} width="26" rx="8" fill={i === 3 ? TEAL : SAND} fillOpacity={i === 3 ? 1 : 0.35 + i * 0.15}
          initial={{ y: 170, height: 0 }} whileInView={{ y: 170 - h, height: h }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }} />
      ))}
      <motion.path d="M30 120 C 80 110, 110 70, 175 30" fill="none" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 0"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.6 }} />
      <motion.circle cx="175" cy="30" r="6" fill={TEAL} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.7, type: "spring" }} />
    </svg>
  );
}

export function ArtSpark() {
  return (
    <svg viewBox="0 0 200 190" className="h-full w-full" aria-hidden="true">
      <g style={{ transformOrigin: "100px 95px" }} className="animate-spin-slow">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="100" y1="22" x2="100" y2={i % 2 ? 38 : 46} stroke={i % 3 ? SAND : TEAL} strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 30} 100 95)`} />
        ))}
      </g>
      <circle cx="100" cy="95" r="44" fill="none" stroke={SAND} strokeOpacity=".5" strokeDasharray="3 6" />
      <motion.path d="M100 62 L109 86 L134 95 L109 104 L100 128 L91 104 L66 95 L91 86 Z" fill={TEAL}
        initial={{ scale: 0, rotate: -45 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.2 }}
        style={{ transformOrigin: "100px 95px" }} />
    </svg>
  );
}

export function ArtCompass() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[88, 66, 44].map((r, i) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={i ? SAND : TEAL} strokeOpacity={i ? 0.5 : 0.35} strokeDasharray={i === 1 ? "2 6" : undefined} />
      ))}
      {["N", "E", "S", "W"].map((d, i) => (
        <text key={d} x={100 + Math.sin((i * Math.PI) / 2) * 76} y={104 - Math.cos((i * Math.PI) / 2) * 76} textAnchor="middle" fontSize="11" fontWeight="600" fill={TEAL} opacity=".7">{d}</text>
      ))}
      <motion.g style={{ transformOrigin: "100px 100px" }} animate={{ rotate: [-25, 18, -8, 12, 0] }} transition={{ duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}>
        <path d="M100 40 L110 100 L100 92 L90 100 Z" fill={TEAL} />
        <path d="M100 160 L110 100 L100 108 L90 100 Z" fill={SAND} />
      </motion.g>
      <circle cx="100" cy="100" r="5" fill="white" stroke={TEAL} strokeWidth="2" />
    </svg>
  );
}

export function ArtTarget() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[84, 62, 40, 18].map((r, i) => (
        <motion.circle key={r} cx="100" cy="100" r={r} fill={i % 2 ? "white" : "#eff7f5"} stroke={TEAL} strokeOpacity=".35"
          initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12, type: "spring" }} style={{ transformOrigin: "100px 100px" }} />
      ))}
      <motion.g initial={{ x: 70, y: -70, opacity: 0 }} whileInView={{ x: 0, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.7, duration: 0.6, ease: [0.2, 0.9, 0.3, 1.2] }}>
        <line x1="100" y1="100" x2="168" y2="32" stroke={SAND} strokeWidth="3" strokeLinecap="round" />
        <path d="M168 32 L176 22 M168 32 L178 30" stroke={SAND} strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="100" r="6" fill={TEAL} />
      </motion.g>
    </svg>
  );
}
