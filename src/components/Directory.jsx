import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, ChevronDown, ChevronLeft, ChevronRight, LayoutGrid, List, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, featuresForCategory } from "../data/products";
import { CATEGORIES, categoryBySlug } from "../data/categories";
import { INDUSTRIES, COMPANY_SIZES, PRICING_MODELS, DEPLOYMENTS, PLATFORMS } from "../data/industries";
import ProductCard, { CompareButton, SaveButton } from "./ProductCard";
import { Badge, EmptyState, ProductMark } from "./ui";
import { priceLabel, priceUnit, pricingModelName } from "../lib/format";

const PAGE_SIZE = 12;
const SPRING = { type: "spring", stiffness: 380, damping: 34, mass: 0.8 };

const SORTS = [
  { id: "picks", label: "Editor's picks first" },
  { id: "name", label: "Name, A to Z" },
  { id: "price", label: "Lowest starting price" },
];

const list = (params, key) => (params.get(key) ? params.get(key).split(",").filter(Boolean) : []);
const priceNum = (p) => (p.startingPrice ? parseFloat(p.startingPrice.replace(/[^0-9.]/g, "")) : p.freePlan ? 0 : Infinity);

const matchesQuery = (p, q) => {
  if (!q) return true;
  const hay = [p.name, p.vendor, p.tagline, p.description, ...p.categories.map((c) => categoryBySlug(c)?.name ?? ""), ...p.features].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((term) => hay.includes(term));
};

function FilterGroup({ title, options, selected, onToggle, counts, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? options : options.slice(0, 7);
  return (
    <fieldset className="border-b border-ink-150/80 py-4 last:border-0">
      <legend className="sr-only">{title}</legend>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between text-[13px] font-semibold text-ink-950" aria-expanded={open}>
        <span className="flex items-center gap-2">
          {title}
          {selected.length > 0 && <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-iris-600 px-1 text-[10px] text-white">{selected.length}</span>}
        </span>
        <ChevronDown className={`h-4 w-4 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="mt-3 space-y-0.5">
          {visible.map((o) => {
            const on = selected.includes(o.id);
            const n = counts[o.id] ?? 0;
            return (
              <label key={o.id} className={`group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-[13px] transition-colors hover:bg-ink-50 ${n === 0 && !on ? "opacity-45" : ""}`}>
                <input type="checkbox" checked={on} onChange={() => onToggle(o.id)} className="peer sr-only" />
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-iris-400 ${on ? "border-iris-600 bg-iris-600" : "border-ink-300 bg-white group-hover:border-ink-400"}`}>
                  {on && <Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" />}
                </span>
                <span className={`flex-1 ${on ? "font-medium text-ink-950" : "text-ink-600"}`}>{o.name}</span>
                <span className="text-[11px] tabular-nums text-ink-400">{n}</span>
              </label>
            );
          })}
          {options.length > 7 && (
            <button type="button" onClick={() => setShowAll((s) => !s)} className="link ml-2 mt-1 text-xs">
              {showAll ? "Show fewer" : `Show all ${options.length}`}
            </button>
          )}
        </div>
      )}
    </fieldset>
  );
}

function ProductRow({ product: p }) {
  return (
    <article className="spotlight card card-hover group flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
      <ProductMark product={p} />
      <div className="relative min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[15px] font-semibold">
            <Link to={`/software/${p.slug}`} className="after:absolute after:inset-0 focus:outline-none">
              {p.name}
            </Link>
          </h3>
          {p.editorsPick && <Badge tone="ember">Editor's pick</Badge>}
          {p.freePlan && <Badge tone="mint">Free plan</Badge>}
        </div>
        <p className="mt-0.5 line-clamp-1 text-sm text-ink-500">{p.tagline}</p>
      </div>
      <div className="hidden w-36 text-right md:block">
        <p className="text-sm font-semibold text-ink-950">
          {priceLabel(p)}
          <span className="text-xs font-normal text-ink-400">{priceUnit(p)}</span>
        </p>
        <p className="text-xs text-ink-400">{pricingModelName(p.pricingModel)}</p>
      </div>
      <div className="relative z-10 flex items-center gap-2">
        <CompareButton slug={p.slug} compact />
        <SaveButton slug={p.slug} compact />
      </div>
    </article>
  );
}

export default function Directory({ preset = "all", lockedCategory, lockedIndustry }) {
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const [view, setView] = useState("grid");
  const q = params.get("q") ?? "";
  const [qInput, setQInput] = useState(q);
  useEffect(() => setQInput(q), [q]);

  const filters = {
    category: lockedCategory ? [lockedCategory] : list(params, "category"),
    industry: lockedIndustry ? [lockedIndustry] : list(params, "industry"),
    pricing: list(params, "pricing"),
    size: list(params, "size"),
    deploy: list(params, "deploy"),
    platform: list(params, "platform"),
    feature: list(params, "feature"),
    offer: list(params, "offer"),
  };
  const sort = params.get("sort") ?? "picks";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const update = (mutate) => {
    const next = new URLSearchParams(params);
    mutate(next);
    next.delete("page");
    setParams(next, { replace: true });
  };

  const toggle = (key, id) =>
    update((next) => {
      const cur = list(next, key);
      const val = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      val.length ? next.set(key, val.join(",")) : next.delete(key);
      if (key === "category") next.delete("feature");
    });

  const base = useMemo(() => {
    if (preset === "trending") return PRODUCTS.filter((p) => p.trending);
    if (preset === "free") return PRODUCTS.filter((p) => p.freePlan || p.pricingModel === "free");
    if (preset === "new") return PRODUCTS.filter((p) => p.isNew);
    return PRODUCTS;
  }, [preset]);

  // Every filter except `skip`, so each group counts its own options.
  const applyFilters = (skip) =>
    base.filter(
      (p) =>
        matchesQuery(p, q) &&
        (skip === "category" || !filters.category.length || filters.category.some((c) => p.categories.includes(c))) &&
        (skip === "industry" || !filters.industry.length || filters.industry.some((i) => p.industries.includes(i))) &&
        (skip === "pricing" || !filters.pricing.length || filters.pricing.includes(p.pricingModel)) &&
        (skip === "size" || !filters.size.length || filters.size.some((s) => p.sizes.includes(s))) &&
        (skip === "deploy" || !filters.deploy.length || filters.deploy.some((d) => p.deployments.includes(d))) &&
        (skip === "platform" || !filters.platform.length || filters.platform.every((d) => p.platforms.includes(d))) &&
        (skip === "feature" || !filters.feature.length || filters.feature.every((f) => p.features.includes(f))) &&
        (skip === "offer" || !filters.offer.length || filters.offer.every((o) => (o === "free-plan" ? p.freePlan : o === "free-trial" ? p.freeTrial : true)))
    );

  const results = useMemo(() => {
    const sorted = [...applyFilters(null)];
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "price") sorted.sort((a, b) => priceNum(a) - priceNum(b) || a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(b.editorsPick) - Number(a.editorsPick) || Number(b.trending) - Number(a.trending) || a.order - b.order);
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, params.toString(), lockedCategory, lockedIndustry]);

  const countBy = (skip, getter) =>
    applyFilters(skip).reduce((acc, p) => {
      [].concat(getter(p)).forEach((k) => (acc[k] = (acc[k] ?? 0) + 1));
      return acc;
    }, {});

  const singleCategory = filters.category.length === 1 ? filters.category[0] : null;

  const groups = [
    !lockedCategory && { key: "category", title: "Category", options: CATEGORIES.map((c) => ({ id: c.slug, name: c.name })), counts: countBy("category", (p) => p.categories) },
    singleCategory && { key: "feature", title: "Features", options: featuresForCategory(singleCategory).map((f) => ({ id: f, name: f })), counts: countBy("feature", (p) => p.features) },
    {
      key: "offer",
      title: "Try before you buy",
      options: [
        { id: "free-plan", name: "Free plan" },
        { id: "free-trial", name: "Free trial" },
      ],
      counts: countBy("offer", (p) => [p.freePlan && "free-plan", p.freeTrial && "free-trial"].filter(Boolean)),
    },
    { key: "pricing", title: "Pricing model", options: PRICING_MODELS, counts: countBy("pricing", (p) => p.pricingModel) },
    { key: "size", title: "Company size", options: COMPANY_SIZES, counts: countBy("size", (p) => p.sizes) },
    { key: "platform", title: "Platforms", options: PLATFORMS, counts: countBy("platform", (p) => p.platforms), defaultOpen: false },
    { key: "deploy", title: "Deployment", options: DEPLOYMENTS, counts: countBy("deploy", (p) => p.deployments), defaultOpen: false },
    !lockedIndustry && { key: "industry", title: "Industry", options: INDUSTRIES.map((i) => ({ id: i.slug, name: i.name })), counts: countBy("industry", (p) => p.industries), defaultOpen: false },
  ].filter(Boolean);

  const activeChips = groups.flatMap((g) =>
    filters[g.key]
      .filter(() => !(g.key === "category" && lockedCategory) && !(g.key === "industry" && lockedIndustry))
      .map((id) => ({ key: g.key, id, label: g.options.find((o) => o.id === id)?.name ?? id }))
  );

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const goPage = (n) => {
    const next = new URLSearchParams(params);
    n > 1 ? next.set("page", String(n)) : next.delete("page");
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAll = () => update((next) => ["q", "category", "industry", "pricing", "size", "deploy", "platform", "feature", "offer"].forEach((k) => next.delete(k)));

  const sidebar = groups.map((g) => (
    <FilterGroup key={g.key} title={g.title} options={g.options} counts={g.counts} selected={filters[g.key]} defaultOpen={g.defaultOpen !== false} onToggle={(id) => toggle(g.key, id)} />
  ));

  return (
    <div className="container-site py-10 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-[16.5rem_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="card no-scrollbar sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto px-4 py-2">
            <div className="flex items-center justify-between border-b border-ink-150/80 py-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink-950">
                <SlidersHorizontal className="h-4 w-4 text-iris-600" aria-hidden="true" /> Filters
              </p>
              {activeChips.length > 0 && (
                <button type="button" onClick={clearAll} className="link text-xs">
                  Reset
                </button>
              )}
            </div>
            {sidebar}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <form
              role="search"
              className="relative flex-1"
              onSubmit={(e) => {
                e.preventDefault();
                update((next) => (qInput.trim() ? next.set("q", qInput.trim()) : next.delete("q")));
              }}
            >
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
              <input
                type="search"
                value={qInput}
                onChange={(e) => setQInput(e.target.value)}
                onBlur={() => qInput.trim() !== q && update((next) => (qInput.trim() ? next.set("q", qInput.trim()) : next.delete("q")))}
                placeholder="Search by product, vendor or feature"
                aria-label="Search products"
                className="input h-12 rounded-full pl-11"
              />
            </form>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setDrawer(true)} className="btn-secondary h-12 lg:hidden">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Filters
                {activeChips.length > 0 && <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-iris-600 px-1 text-[10px] text-white">{activeChips.length}</span>}
              </button>
              <label className="sr-only" htmlFor="sort">
                Sort by
              </label>
              <div className="relative">
                <select id="sort" value={sort} onChange={(e) => update((next) => next.set("sort", e.target.value))} className="input h-12 w-auto cursor-pointer appearance-none rounded-full pr-10">
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
              </div>
              <div className="hidden rounded-full border border-ink-150 bg-white p-1 shadow-soft sm:flex" role="group" aria-label="Layout">
                {[
                  ["grid", LayoutGrid],
                  ["list", List],
                ].map(([v, I]) => (
                  <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} aria-label={`${v} view`} className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${view === v ? "bg-iris-700 text-white" : "text-ink-400 hover:text-ink-900"}`}>
                    <I className="h-4 w-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex min-h-8 flex-wrap items-center gap-2">
            <p className="mr-2 text-sm text-ink-500" aria-live="polite">
              <span className="font-semibold text-ink-950">{results.length}</span> {results.length === 1 ? "product" : "products"}
              {q && (
                <>
                  {" "}
                  for “<span className="font-medium text-ink-950">{q}</span>”
                </>
              )}
            </p>
            {q && (
              <button type="button" onClick={() => update((n) => n.delete("q"))} className="chip bg-ink-100 py-1 text-ink-700 hover:bg-ink-150">
                “{q}” <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
            {activeChips.map((c) => (
              <button key={c.key + c.id} type="button" onClick={() => toggle(c.key, c.id)} className="chip bg-iris-50 py-1 text-iris-700 ring-1 ring-inset ring-iris-100 hover:bg-iris-100">
                {c.label} <X className="h-3 w-3" aria-label="remove" />
              </button>
            ))}
          </div>

          {shown.length ? (
            view === "grid" ? (
              <motion.div layout className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {shown.map((p) => (
                    <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={SPRING}>
                      <ProductCard product={p} showCategory={!lockedCategory} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div layout className="mt-5 space-y-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {shown.map((p) => (
                    <motion.div key={p.slug} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} transition={SPRING}>
                      <ProductRow product={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )
          ) : (
            <div className="mt-5">
              <EmptyState
                icon={SearchX}
                title="Nothing matches, yet"
                action={
                  <button type="button" onClick={clearAll} className="btn-secondary">
                    Clear search and filters
                  </button>
                }
              >
                Try removing a filter or searching a broader term.
              </EmptyState>
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
              <button type="button" disabled={current === 1} onClick={() => goPage(current - 1)} className="btn-secondary h-10 w-10 p-0" aria-label="Previous page">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => goPage(n)}
                  aria-current={n === current ? "page" : undefined}
                  className={`h-10 min-w-10 rounded-full px-3 text-sm font-medium transition ${n === current ? "bg-iris-700 text-white shadow-card" : "text-ink-600 hover:bg-white hover:shadow-soft"}`}
                >
                  {n}
                </button>
              ))}
              <button type="button" disabled={current === pages} onClick={() => goPage(current + 1)} className="btn-secondary h-10 w-10 p-0" aria-label="Next page">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-ink-950/25 backdrop-blur-sm" onClick={() => setDrawer(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[85vh] animate-fade-up flex-col rounded-t-[28px] bg-white shadow-float">
            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-ink-200" />
            <div className="flex items-center justify-between px-5 py-3">
              <p className="text-lg font-semibold text-ink-950">Filters</p>
              <button type="button" onClick={() => setDrawer(false)} className="btn-ghost h-9 w-9 p-0" aria-label="Close filters">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto px-5">{sidebar}</div>
            <div className="flex gap-3 border-t border-ink-150 p-4">
              <button type="button" onClick={clearAll} className="btn-secondary flex-1">
                Reset
              </button>
              <button type="button" onClick={() => setDrawer(false)} className="btn-primary flex-1">
                Show {results.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
