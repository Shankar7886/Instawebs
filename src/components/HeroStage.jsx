import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { ProductMark } from "./ui";

// Each headline word lights up the products in its categories.
export const SCENES = [
  { word: "CRM", cats: ["crm-software", "sales-software"] },
  { word: "help desk", cats: ["help-desk", "customer-support", "ai-chatbots"] },
  { word: "payroll tool", cats: ["payroll-software", "hr-software", "recruiting-software"] },
  { word: "project hub", cats: ["project-management", "collaboration-software"] },
  { word: "online store", cats: ["ecommerce", "website-builders"] },
  { word: "analytics stack", cats: ["analytics", "business-intelligence", "database-software"] },
];

const priceNum = (p) => (p.startingPrice ? parseFloat(p.startingPrice.replace(/[^0-9.]/g, "")) : null);

export function useScene(paused) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % SCENES.length), 2800);
    return () => clearInterval(t);
  }, [paused]);
  return [i, setI];
}

export function RotatingWord({ index }) {
  const word = SCENES[index].word;
  return (
    <span className="relative inline-flex justify-center whitespace-nowrap align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          initial={{ y: "70%", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(10px)" }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="serif-accent text-gradient inline-block pb-[0.08em] pr-[0.06em]"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// A perspective floor with one tile per product. When the scene changes, the
// matching products glide to the centre and rise; the rest flow outwards.
const COLS = 12;
const ROWS = 5;
// Cells ordered by distance from the focus point (upper-middle of the floor).
const CELLS = Array.from({ length: COLS * ROWS }, (_, k) => ({ c: k % COLS, r: Math.floor(k / COLS) }))
  .map((cell) => ({ ...cell, d: Math.hypot((cell.c - (COLS - 1) / 2) * 1, (cell.r - 1.6) * 1.35) }))
  .sort((a, b) => a.d - b.d);

export function LogoFloor({ index }) {
  const scene = SCENES[index];
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-1, 1], [46, 38]), { stiffness: 70, damping: 20 });
  const rotZ = useSpring(useTransform(mx, [-1, 1], [-3.5, 3.5]), { stiffness: 70, damping: 20 });
  const [cell, setCell] = useState(84);

  useEffect(() => {
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => setCell(window.innerWidth < 640 ? 58 : 84);
    onResize();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, [mx, my]);

  // Active products take the cells closest to the focus; the rest keep a stable order.
  const placement = useMemo(() => {
    const on = PRODUCTS.filter((p) => p.categories.some((c) => scene.cats.includes(c)));
    const off = PRODUCTS.filter((p) => !on.includes(p)).sort((a, b) => ((a.order * 37) % 61) - ((b.order * 37) % 61));
    const map = {};
    [...on, ...off].forEach((p, i) => (map[p.slug] = { ...CELLS[i], on: i < on.length }));
    return map;
  }, [scene]);

  const gap = cell * 0.2;
  const rowGap = cell * 0.42; // room for the name labels under raised tiles
  const width = COLS * cell + (COLS - 1) * gap;
  const height = ROWS * cell + (ROWS - 1) * rowGap;

  return (
    <div className="relative h-[19rem] w-full overflow-hidden sm:h-[26rem] [perspective:1600px] [perspective-origin:50%_0%]" aria-hidden="true">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 [transform-style:preserve-3d]" style={{ width, height }}>
        <motion.div style={{ rotateX: rotX, rotateZ: rotZ, transformStyle: "preserve-3d", transformOrigin: "50% 0%", width, height }} className="relative">
          {PRODUCTS.map((p) => {
            const pos = placement[p.slug];
            return (
              <motion.div
                key={p.slug}
                initial={false}
                animate={{ x: pos.c * (cell + gap), y: pos.r * (cell + rowGap), z: pos.on ? 34 : 0, opacity: pos.on ? 1 : 0.42, scale: pos.on ? 1.04 : 0.94 }}
                transition={{ type: "spring", stiffness: 70, damping: 16, mass: 0.9 }}
                style={{ width: cell, height: cell, transformStyle: "preserve-3d" }}
                className="absolute left-0 top-0"
              >
                <motion.div initial={false} animate={{ opacity: pos.on ? 0.5 : 0 }} transition={{ duration: 0.6 }} className="absolute inset-[-16%] rounded-[30%] blur-xl" style={{ background: p.brandColor }} />
                <div className={`relative flex h-full w-full items-center justify-center rounded-[24%] border bg-white transition-shadow duration-700 ${pos.on ? "border-white shadow-[0_22px_34px_-14px_rgba(11,12,23,.5)]" : "border-ink-150/80 shadow-soft"}`}>
                  <ProductMark product={p} size={cell < 70 ? "sm" : "md"} className="!shadow-none !ring-0" />
                </div>
                <motion.span
                  initial={false}
                  animate={{ opacity: pos.on ? 1 : 0, y: pos.on ? 0 : -4 }}
                  transition={{ duration: 0.4, delay: pos.on ? 0.35 : 0 }}
                  className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink-950 px-2 py-0.5 text-[10px] font-semibold text-white shadow-card sm:text-[11px]"
                >
                  {p.name.replace(" Sales Cloud", "").replace(" Workforce Now", "")}
                </motion.span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-canvas" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-canvas to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-canvas to-transparent" />
    </div>
  );
}

export function SceneCaption({ index }) {
  const scene = SCENES[index];
  const items = PRODUCTS.filter((p) => p.categories.some((c) => scene.cats.includes(c)));
  const prices = items.map(priceNum).filter((n) => n != null);
  const from = prices.length ? Math.min(...prices) : null;
  const top = [...items].sort((a, b) => Number(b.editorsPick) - Number(a.editorsPick) || a.order - b.order).slice(0, 4);
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={scene.word} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
        <Link
          to={`/compare?p=${top.map((p) => p.slug).join(",")}`}
          className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-ink-150 bg-white/90 py-2 pl-4 pr-4 text-[13px] shadow-card backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lift sm:py-1.5 sm:pl-1.5 sm:text-sm"
        >
          <span className="hidden -space-x-2 sm:flex">
            {top.map((p) => (
              <span key={p.slug} className="rounded-lg ring-2 ring-white">
                <ProductMark product={p} size="xs" />
              </span>
            ))}
          </span>
          <span className="text-ink-600">
            <span className="font-semibold text-ink-950">{items.length}</span> {scene.word} tools
            {from != null && (
              <>
                {" "}
                · from <span className="font-semibold text-ink-950">${from}</span>
              </>
            )}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-iris-600">
            <span className="sm:hidden">Compare</span>
            <span className="hidden sm:inline">Compare top {top.length}</span> <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      </motion.div>
    </AnimatePresence>
  );
}
