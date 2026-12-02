import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, GitCompareArrows, Link2, Minus, Plus, Search, X } from "lucide-react";
import { PRODUCTS, POPULAR_COMPARISONS, productBySlug } from "../data/products";
import { categoryBySlug } from "../data/categories";
import { useStore, MAX_COMPARE } from "../lib/store";
import { PageHero, ProductMark, EmptyState, Reveal } from "../components/ui";
import { SaveButton } from "../components/ProductCard";
import { deploymentName, priceLabel, priceUnit, pricingModelName, sizeName } from "../lib/format";

function Picker({ exclude, onPick, autoFocus = false }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const results = PRODUCTS.filter((p) => !exclude.includes(p.slug) && (!q || `${p.name} ${p.vendor} ${categoryBySlug(p.category).name}`.toLowerCase().includes(q.toLowerCase()))).slice(0, 8);
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
      <input
        type="search"
        value={q}
        autoFocus={autoFocus}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Add a product"
        aria-label="Add a product to compare"
        className="input rounded-full pl-10"
      />
      {open && results.length > 0 && (
        <ul className="card absolute inset-x-0 top-full z-30 mt-2 max-h-72 min-w-[16rem] overflow-y-auto p-1.5 shadow-float" role="listbox">
          {results.map((p) => (
            <li key={p.slug}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onPick(p.slug);
                  setQ("");
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-ink-50"
              >
                <ProductMark product={p} size="xs" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-ink-950">{p.name}</span>
                  <span className="block text-xs text-ink-400">{categoryBySlug(p.category).name}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const yes = (
  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-mint-50 ring-1 ring-mint-100">
    <Check className="h-3.5 w-3.5 text-mint-600" strokeWidth={3} aria-label="Yes" />
  </span>
);
const no = <Minus className="h-4 w-4 text-ink-300" aria-label="No" />;
const priceNum = (p) => (p.startingPrice ? parseFloat(p.startingPrice.replace(/[^0-9.]/g, "")) : null);

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const { compare, setCompare, notify } = useStore();
  const [diffOnly, setDiffOnly] = useState(false);

  const fromUrl = params.get("p");
  const slugs = useMemo(() => {
    const raw = fromUrl != null ? fromUrl.split(",") : compare;
    return [...new Set(raw)].filter((s) => productBySlug(s)).slice(0, MAX_COMPARE);
  }, [fromUrl, compare]);

  useEffect(() => {
    if (fromUrl != null && slugs.join() !== compare.join()) setCompare(slugs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromUrl]);

  const setSlugs = (next) => {
    setCompare(next);
    setParams(next.length ? { p: next.join(",") } : {}, { replace: true });
  };

  const items = slugs.map(productBySlug);
  const featureRows = [...new Set(items.flatMap((p) => p.features))].sort((a, b) => items.filter((p) => p.features.includes(b)).length - items.filter((p) => p.features.includes(a)).length || a.localeCompare(b));
  const prices = items.map(priceNum).filter((n) => n != null);
  const lowest = prices.length > 1 ? Math.min(...prices) : null;

  const rows = [
    { group: "Overview" },
    { label: "Vendor", get: (p) => p.vendor },
    { label: "Category", get: (p) => categoryBySlug(p.category).name },
    { label: "Best for", get: (p) => p.bestFor },
    { group: "Pricing" },
    {
      label: "Starting price",
      get: (p) => `${priceLabel(p)}${priceUnit(p)}`,
      render: (p) => (
        <span className="inline-flex flex-wrap items-center gap-2">
          <span className="font-semibold text-ink-950">
            {priceLabel(p)}
            <span className="font-normal text-ink-400">{priceUnit(p)}</span>
          </span>
          {lowest != null && priceNum(p) === lowest && <span className="chip bg-mint-50 text-mint-700 ring-1 ring-mint-100">Lowest entry</span>}
        </span>
      ),
    },
    { label: "Pricing model", get: (p) => pricingModelName(p.pricingModel) },
    { label: "Free plan", get: (p) => p.freePlan, bool: true },
    { label: "Free trial", get: (p) => !!p.freeTrial, bool: true },
    { group: "Fit" },
    { label: "Company size", get: (p) => p.sizes.map(sizeName).join(", ") },
    { label: "Platforms", get: (p) => p.platforms.join(", ") },
    { label: "Deployment", get: (p) => p.deployments.map(deploymentName).join(", ") },
    { group: "Features" },
    ...featureRows.map((f) => ({ label: f, get: (p) => p.features.includes(f), bool: true })),
  ];

  const differs = (r) => r.get && new Set(items.map((p) => String(r.get(p)))).size > 1;
  const visibleRows = rows.filter((r, i) => {
    if (!diffOnly || items.length < 2) return true;
    if (r.group) {
      const next = rows.slice(i + 1);
      const end = next.findIndex((x) => x.group);
      return (end === -1 ? next : next.slice(0, end)).some(differs);
    }
    return differs(r);
  });

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify("Comparison link copied");
    } catch {
      notify("Copy the address bar to share");
    }
  };

  return (
    <>
      <PageHero eyebrow="Compare" title="Side by side," accent="at a glance." compact>
        <p>Add up to {MAX_COMPARE} products. The link updates as you go, so you can share the comparison with your team.</p>
      </PageHero>

      <div className="container-site py-12">
        {items.length === 0 ? (
          <div className="space-y-14">
            <div className="mx-auto max-w-md">
              <Picker exclude={[]} onPick={(s) => setSlugs([s])} />
            </div>
            <EmptyState icon={GitCompareArrows} title="Nothing to compare yet">
              Search for a product above, or tap Compare on any product card.
            </EmptyState>
            <div>
              <h2 className="mb-6 text-2xl font-semibold">Or start from a popular matchup</h2>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {POPULAR_COMPARISONS.map((s, i) => (
                  <Reveal key={s.join()} delay={i * 40}>
                    <Link to={`/compare?p=${s.join(",")}`} className="spotlight card card-hover group flex h-full flex-col p-5">
                      <div className="relative flex -space-x-2">
                        {s.map((x) => (
                          <span key={x} className="rounded-xl ring-2 ring-white">
                            <ProductMark product={productBySlug(x)} size="sm" />
                          </span>
                        ))}
                      </div>
                      <span className="relative mt-4 flex-1 text-sm font-medium text-ink-950">{s.map((x) => productBySlug(x).name).join(" vs ")}</span>
                      <ArrowRight className="relative mt-3 h-4 w-4 text-ink-300 transition group-hover:translate-x-1 group-hover:text-iris-600" aria-hidden="true" />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex cursor-pointer items-center gap-3 text-sm text-ink-700">
                <span className="relative inline-flex">
                  <input type="checkbox" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} className="peer sr-only" />
                  <span className="h-6 w-11 rounded-full bg-ink-200 transition peer-checked:bg-iris-600 peer-focus-visible:ring-2 peer-focus-visible:ring-iris-400" />
                  <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                </span>
                Show differences only
              </label>
              <button type="button" onClick={copyLink} className="btn-secondary py-2">
                <Link2 className="h-4 w-4" aria-hidden="true" /> Copy link
              </button>
            </div>
            <div className="card overflow-x-auto p-0">
              <table className="w-full table-fixed border-collapse text-[13px] sm:text-sm" style={{ minWidth: `${112 + (items.length + (items.length < MAX_COMPARE ? 1 : 0)) * 164}px` }}>
                <colgroup>
                  <col className="w-28 sm:w-48" />
                  {items.map((p) => (
                    <col key={p.slug} />
                  ))}
                  {items.length < MAX_COMPARE && <col />}
                </colgroup>
                <thead>
                  <tr className="align-top">
                    <th scope="col" className="sticky left-0 z-10 bg-white p-3 text-left align-bottom sm:p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
                        {items.length} of {MAX_COMPARE}
                      </span>
                    </th>
                    {items.map((p) => (
                      <th key={p.slug} scope="col" className="border-l border-ink-100 bg-white p-3 text-left font-normal sm:p-5">
                        <div className="flex items-start justify-between gap-2">
                          <ProductMark product={p} size="md" className="sm:h-16 sm:w-16 sm:rounded-2xl sm:p-3.5" />
                          <button type="button" onClick={() => setSlugs(slugs.filter((s) => s !== p.slug))} className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-400 transition hover:bg-ink-100 hover:text-ink-900" aria-label={`Remove ${p.name}`}>
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <Link to={`/software/${p.slug}`} className="group mt-4 flex items-center gap-1 text-base font-semibold text-ink-950 hover:text-iris-700">
                          {p.name}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                        <p className="mt-1 hidden text-xs leading-5 text-ink-500 sm:line-clamp-2">{p.tagline}</p>
                        <div className="mt-4">
                          <SaveButton slug={p.slug} />
                        </div>
                      </th>
                    ))}
                    {items.length < MAX_COMPARE && (
                      <th scope="col" className="border-l border-ink-100 bg-white p-3 text-left font-normal sm:p-5">
                        <div className="flex h-full flex-col gap-3 rounded-2xl border border-dashed border-ink-200 bg-ink-50/50 p-3 sm:p-4">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-ink-150 bg-white text-ink-400 shadow-soft sm:h-16 sm:w-16">
                            <Plus className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <Picker exclude={slugs} onPick={(s) => setSlugs([...slugs, s])} />
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((r) =>
                    r.group ? (
                      <tr key={r.group}>
                        <th colSpan={items.length + 2} scope="colgroup" className="bg-ink-50/80 px-3 py-2.5 sm:px-5 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                          {r.group}
                        </th>
                      </tr>
                    ) : (
                      <tr key={r.label} className="group border-t border-ink-100 transition-colors hover:bg-iris-50/40">
                        <th scope="row" className="sticky left-0 z-[1] bg-white px-3 py-3 text-left font-medium text-ink-600 group-hover:bg-iris-50/40 sm:px-5 sm:py-3.5">
                          {r.label}
                        </th>
                        {items.map((p) => {
                          const v = r.get(p);
                          return (
                            <td key={p.slug} className="border-l border-ink-100 px-3 py-3 text-ink-800 sm:px-5 sm:py-3.5">
                              {r.render ? r.render(p) : r.bool ? (v ? yes : no) : v}
                            </td>
                          );
                        })}
                        {items.length < MAX_COMPARE && <td className="border-l border-ink-100" />}
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-ink-400">From vendors' public information, not verified by TripCore. Confirm pricing with each vendor.</p>
          </>
        )}
      </div>
    </>
  );
}
