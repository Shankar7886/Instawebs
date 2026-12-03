import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, Check, GitCompareArrows, MousePointerClick, Plus, X } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useStore, MAX_COMPARE } from "../lib/store";
import { priceLabel, priceUnit } from "../lib/format";
import { ProductMark } from "./ui";

const TABS = [
  { id: "all", name: "All", cats: null },
  { id: "sales", name: "CRM & sales", cats: ["crm-software", "sales-software"] },
  { id: "work", name: "Work", cats: ["project-management", "collaboration-software", "video-conferencing", "workflow-automation"] },
  { id: "finance", name: "Finance", cats: ["accounting-software", "payroll-software", "erp-software"] },
  { id: "support", name: "Support", cats: ["help-desk", "customer-support", "ai-chatbots"] },
  { id: "marketing", name: "Marketing", cats: ["email-marketing", "marketing-automation"] },
];

const TOGGLES = [
  { id: "free", name: "Free plan", test: (p) => p.freePlan },
  { id: "trial", name: "Free trial", test: (p) => p.freeTrial },
  { id: "cheap", name: "Under $15", test: (p) => p.startingPrice && parseFloat(p.startingPrice.replace(/[^0-9.]/g, "")) < 15 },
];

const spring = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 };

export default function ShortlistBuilder() {
  const { compare, setCompare, notify } = useStore();
  const [tab, setTab] = useState("all");
  const [toggles, setToggles] = useState([]);

  const pool = useMemo(() => {
    const t = TABS.find((x) => x.id === tab);
    return PRODUCTS.filter((p) => p.icon)
      .filter((p) => !t.cats || p.categories.some((c) => t.cats.includes(c)))
      .filter((p) => toggles.every((id) => TOGGLES.find((x) => x.id === id).test(p)))
      .sort((a, b) => Number(b.editorsPick) - Number(a.editorsPick) || Number(b.trending) - Number(a.trending) || a.order - b.order)
      .slice(0, 12);
  }, [tab, toggles]);

  const picked = compare.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean);

  const toggle = (slug) => {
    if (compare.includes(slug)) return setCompare(compare.filter((s) => s !== slug));
    if (compare.length >= MAX_COMPARE) return notify(`Shortlist holds up to ${MAX_COMPARE}. Remove one to add another.`);
    setCompare([...compare, slug]);
  };

  return (
    <LayoutGroup id="builder">
      <div className="relative mx-auto max-w-6xl">
        <div className="absolute -inset-x-8 -bottom-12 top-12 -z-10 rounded-[3rem] bg-gradient-to-r from-iris-300 via-[#f1e2c9] to-aqua-300 opacity-45 blur-3xl" aria-hidden="true" />
        <div className="rounded-[26px] border border-white/80 bg-white/55 p-2 shadow-float backdrop-blur-xl">
          <div className="overflow-hidden rounded-[20px] border border-ink-150 bg-white">
            {/* toolbar */}
            <div className="flex flex-col gap-3 border-b border-ink-100 bg-ink-50/60 px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-500" />
                </span>
                <p className="text-[13px] font-medium text-ink-900">Try it: build a shortlist</p>
                <span className="hidden items-center gap-1 text-xs text-ink-400 sm:inline-flex">
                  <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" /> tap a product to add it
                </span>
              </div>
              <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    aria-pressed={tab === t.id}
                    className="relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] transition-colors"
                  >
                    {tab === t.id && <motion.span layoutId="builder-tab" transition={spring} className="absolute inset-0 rounded-full bg-iris-700 shadow-card" />}
                    <span className={`relative ${tab === t.id ? "text-white" : "text-ink-600 hover:text-ink-950"}`}>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_19rem]">
              {/* grid */}
              <div className="p-4 sm:p-5">
                <div className="mb-4 flex flex-wrap gap-2">
                  {TOGGLES.map((t) => {
                    const on = toggles.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setToggles((cur) => (on ? cur.filter((x) => x !== t.id) : [...cur, t.id]))}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${on ? "border-iris-300 bg-iris-50 text-iris-700" : "border-ink-150 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-800"}`}
                      >
                        <motion.span animate={{ rotate: on ? 0 : 45, scale: on ? 1 : 0.9 }} transition={spring} className="inline-flex">
                          {on ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /> : <Plus className="h-3 w-3 rotate-45" aria-hidden="true" />}
                        </motion.span>
                        {t.name}
                      </button>
                    );
                  })}
                  <span className="ml-auto self-center text-xs tabular-nums text-ink-400">{pool.length} shown</span>
                </div>

                <motion.ul layout className="grid min-h-[13rem] grid-cols-2 content-start gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {pool.map((p, idx) => {
                      const on = compare.includes(p.slug);
                      return (
                        <motion.li
                          key={p.slug}
                          layout
                          initial={{ opacity: 0, scale: 0.85, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={spring}
                          className={idx >= 8 ? "max-sm:hidden" : ""}
                        >
                          <button
                            type="button"
                            onClick={() => toggle(p.slug)}
                            aria-pressed={on}
                            className={`group relative flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors ${on ? "border-iris-300 bg-iris-50/70" : "border-ink-150 bg-white hover:border-ink-300 hover:shadow-card"}`}
                          >
                            <span className="relative h-10 w-10 shrink-0">
                              {on ? (
                                <span className="absolute inset-0 rounded-xl border border-dashed border-iris-300 bg-white" />
                              ) : (
                                <motion.span layoutId={`mark-${p.slug}`} transition={spring} className="absolute inset-0">
                                  <ProductMark product={p} size="sm" />
                                </motion.span>
                              )}
                            </span>
                            <span className="min-w-0 flex-1 pr-5">
                              <span className="block truncate text-[13px] font-semibold text-ink-950">{p.name}</span>
                              <span className="block truncate text-[11px] text-ink-400">
                                {priceLabel(p)}
                                {priceUnit(p)}
                              </span>
                            </span>
                            <span className={`absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full transition-all ${on ? "bg-iris-600 text-white" : "bg-ink-100 text-ink-400 opacity-0 group-hover:opacity-100"}`}>
                              {on ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /> : <Plus className="h-3 w-3" aria-hidden="true" />}
                            </span>
                          </button>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                  {pool.length === 0 && <li className="col-span-full flex items-center justify-center text-sm text-ink-400">No products match these filters.</li>}
                </motion.ul>
              </div>

              {/* shortlist tray */}
              <div className="border-t border-ink-100 bg-gradient-to-b from-ink-50/80 to-white p-4 sm:p-5 lg:border-l lg:border-t-0">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">Your shortlist</p>
                  {picked.length > 0 && (
                    <button type="button" onClick={() => setCompare([])} className="text-xs text-ink-400 transition hover:text-ink-900">
                      Clear
                    </button>
                  )}
                </div>
                <ul className="grid grid-cols-4 gap-2 lg:grid-cols-1">
                  {Array.from({ length: MAX_COMPARE }, (_, i) => {
                    const p = picked[i];
                    return (
                      <li key={p ? p.slug : `empty-${i}`} className="h-14 lg:h-[3.4rem]">
                        {p ? (
                          <div className="flex h-full items-center gap-3 rounded-2xl border border-ink-150 bg-white px-2.5 shadow-soft max-lg:justify-center">
                            <motion.span layoutId={`mark-${p.slug}`} transition={spring} className="relative h-10 w-10 shrink-0">
                              <ProductMark product={p} size="sm" />
                            </motion.span>
                            <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="hidden min-w-0 flex-1 lg:block">
                              <span className="block truncate text-[13px] font-semibold text-ink-950">{p.name}</span>
                              <span className="block truncate text-[11px] text-ink-400">{p.vendor}</span>
                            </motion.span>
                            <button type="button" onClick={() => toggle(p.slug)} className="hidden h-6 w-6 items-center justify-center rounded-full text-ink-300 transition hover:bg-ink-100 hover:text-ink-900 lg:inline-flex" aria-label={`Remove ${p.name}`}>
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex h-full items-center justify-center gap-2 rounded-2xl border border-dashed border-ink-200 text-[11px] text-ink-300 lg:justify-start lg:px-4">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-ink-100/70 text-ink-300">{i + 1}</span>
                            <span className="hidden lg:inline">Empty slot</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <Link
                  to={picked.length >= 2 ? `/compare?p=${compare.join(",")}` : "#"}
                  onClick={(e) => picked.length < 2 && e.preventDefault()}
                  aria-disabled={picked.length < 2}
                  className={`btn-glow mt-4 w-full transition-opacity ${picked.length < 2 ? "pointer-events-none opacity-40" : ""}`}
                >
                  <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                  {picked.length < 2 ? `Pick ${2 - picked.length} more to compare` : `Compare ${picked.length} side by side`}
                  {picked.length >= 2 && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
