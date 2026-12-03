import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, BookmarkCheck, Check, Gift, Sparkles, Timer, TrendingDown } from "lucide-react";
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

export const SCENE_MS = 4200;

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
    <span className="relative inline-flex justify-center whitespace-nowrap align-baseline lg:justify-start">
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

// A crisp "live comparison" window: the top tools for the current scene,
// with real starting prices, offers and the features they share.
const short = (name) => name.replace(" Sales Cloud", "").replace(" Workforce Now", "").replace(" Marketing Hub", "");

export function HeroWindow({ index, compact = false }) {
  const scene = SCENES[index];
  const items = PRODUCTS.filter((p) => p.categories.some((c) => scene.cats.includes(c)));
  const top = [...items].sort((a, b) => Number(b.editorsPick) - Number(a.editorsPick) || a.order - b.order).slice(0, 4);
  const prices = top.map(priceNum);
  const max = Math.max(...prices.filter((n) => n != null), 1);
  const lowest = Math.min(...prices.filter((n) => n != null));
  const shared = (top[0]?.features || []).filter((f) => top.every((p) => p.features.includes(f))).slice(0, 4);
  const href = `/compare?p=${top.map((p) => p.slug).join(",")}`;

  return (
    <div className={`relative ${compact ? "" : "mx-auto max-w-5xl"}`}>
      <div className="absolute -inset-x-10 -bottom-10 top-10 rounded-[3rem] bg-gradient-to-r from-iris-300/50 via-[#f3e3c8]/40 to-aqua-300/50 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 text-left shadow-float ring-1 ring-ink-950/[0.04] backdrop-blur-xl">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-ink-100 px-4 py-3 sm:px-5">
          <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px] text-ink-500 sm:justify-center">
            <span className="hidden sm:inline">Compare</span>
            <span className="hidden text-ink-300 sm:inline">/</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={scene.word} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="truncate font-medium text-ink-950">
                {items.length} {scene.word} tools
              </motion.span>
            </AnimatePresence>
          </div>
          <Link to={href} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-iris-700 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-iris-800">
            Open comparison <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className={compact ? "" : "grid lg:grid-cols-[1fr_17rem]"}>
          {/* product columns */}
          <div className={`grid grid-cols-2 gap-px bg-ink-100 ${compact ? "" : "sm:grid-cols-4"}`}>
            {[0, 1, 2, 3].map((slot) => {
              const p = top[slot];
              return (
                <div key={slot} className="relative bg-white p-4 sm:p-5">
                  <AnimatePresence mode="wait" initial={false}>
                    {p ? (
                      <motion.div
                        key={p.slug}
                        initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                        transition={{ duration: 0.35, delay: slot * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link to={`/software/${p.slug}`} className="group block">
                          <div className="flex items-center justify-between">
                            <ProductMark product={p} size="sm" />
                            {prices[slot] != null && prices[slot] === lowest && (
                              <span className="rounded-full bg-mint-50 px-2 py-0.5 text-[10px] font-semibold text-mint-700 ring-1 ring-mint-100">Lowest</span>
                            )}
                          </div>
                          <p className="mt-3 truncate text-[15px] font-semibold text-ink-950 group-hover:text-iris-700">{short(p.name)}</p>
                          <p className="truncate text-xs text-ink-400">{p.vendor}</p>
                          <p className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">
                            {p.startingPrice || "Quote"}
                            {p.startingPrice && <span className="ml-0.5 text-[11px] font-normal tracking-normal text-ink-400">{p.priceUnit}</span>}
                          </p>
                          <div className="mt-3 flex min-h-[22px] flex-wrap gap-1">
                            {p.freePlan && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-iris-50 px-1.5 py-0.5 text-[10px] font-medium text-iris-700">
                                <Gift className="h-3 w-3" aria-hidden="true" /> Free plan
                              </span>
                            )}
                            {p.freeTrial && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-aqua-50 px-1.5 py-0.5 text-[10px] font-medium text-aqua-600">
                                <Timer className="h-3 w-3" aria-hidden="true" /> Trial
                              </span>
                            )}
                          </div>
                          <ul className="mt-4 hidden space-y-1.5 border-t border-ink-100 pt-4 sm:block">
                            {p.features.slice(0, compact ? 2 : 4).map((f) => (
                              <li key={f} className="flex items-center gap-1.5 truncate text-[11px] text-ink-500">
                                <Check className="h-3 w-3 shrink-0 text-mint-600" aria-hidden="true" />
                                <span className="truncate">{f}</span>
                              </li>
                            ))}
                          </ul>
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full min-h-[10rem] items-center justify-center rounded-xl border border-dashed border-ink-150 text-xs text-ink-300">
                        Add a tool
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* insight rail */}
          <div className={compact ? "hidden" : "hidden border-l border-ink-100 bg-ink-50/40 p-5 lg:block"}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">Entry price</p>
            <div className="mt-3 space-y-2.5">
              {top.map((p, i) => (
                <div key={p.slug} className="flex items-center gap-2 text-xs">
                  <span className="w-16 truncate text-ink-600">{short(p.name)}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${prices[i] == null ? 0 : Math.max(6, (prices[i] / max) * 100)}%` }}
                      transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{ background: p.brandColor }}
                    />
                  </div>
                  <span className="w-9 text-right font-medium tabular-nums text-ink-950">{p.startingPrice || "—"}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">All {top.length} include</p>
            <ul className="mt-3 space-y-2">
              {(shared.length ? shared : ["Compared on real plan data"]).map((f) => (
                <li key={scene.word + f} className="flex items-center gap-2 text-xs text-ink-700">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-1.5 text-[11px] leading-4 text-ink-400">
              <Sparkles className="mt-px h-3 w-3 shrink-0 text-iris-500" aria-hidden="true" />
              Ranked by our editors. No vendor can pay for position.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Hero showcase: the comparison window on a pointer-driven 3D tilt, with
// floating callouts that update with each scene.
export function HeroShowcase({ index }) {
  const scene = SCENES[index];
  const items = PRODUCTS.filter((p) => p.categories.some((c) => scene.cats.includes(c)));
  const top = [...items].sort((a, b) => Number(b.editorsPick) - Number(a.editorsPick) || a.order - b.order).slice(0, 4);
  const cheapest = [...top].filter((p) => priceNum(p) != null).sort((a, b) => priceNum(a) - priceNum(b))[0];
  const pick = top[0];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 90, damping: 18 });
  const rotX = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 90, damping: 18 });
  const glowX = useTransform(mx, [-1, 1], ["20%", "80%"]);
  const glowY = useTransform(my, [-1, 1], ["10%", "90%"]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const chip = "absolute z-20 hidden items-center gap-2.5 rounded-2xl border border-white bg-white/90 py-2 pl-2 pr-3.5 text-left shadow-lift backdrop-blur-xl sm:flex";

  return (
    <div className="relative [perspective:1400px]" onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative">
        <HeroWindow index={index} compact />
        {/* moving sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] mix-blend-soft-light"
          style={{ background: useTransform([glowX, glowY], ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(255,255,255,.9), transparent 60%)`) }}
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={"a" + scene.word}
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.25 }}
            className={`${chip} -left-6 -top-7 [transform:translateZ(60px)]`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-mint-50 text-mint-600">
              <TrendingDown className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs leading-4">
              <span className="block text-ink-400">Lowest entry</span>
              <span className="font-semibold text-ink-950">
                {cheapest ? `${cheapest.startingPrice} · ${short(cheapest.name)}` : "Quote-based"}
              </span>
            </span>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={"b" + scene.word}
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.45 }}
            className={`${chip} -bottom-6 -right-6 [transform:translateZ(80px)]`}
          >
            {pick && <ProductMark product={pick} size="xs" />}
            <span className="text-xs leading-4">
              <span className="block text-ink-400">Editor&apos;s pick</span>
              <span className="font-semibold text-ink-950">{pick ? short(pick.name) : "—"}</span>
            </span>
            <BookmarkCheck className="ml-1 h-4 w-4 text-iris-500" aria-hidden="true" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
