import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Bookmark, Flame, Gift, GitCompareArrows, LayoutGrid, Search, Sparkles, Trash2 } from "lucide-react";
import Directory from "../components/Directory";
import ProductCard from "../components/ProductCard";
import Icon from "../components/Icon";
import { EmptyState, IconTile, PageHero, ProductMark, Reveal } from "../components/ui";
import { CATEGORIES, CATEGORY_GROUPS, categoryBySlug } from "../data/categories";
import { INDUSTRIES, industryBySlug } from "../data/industries";
import { GUIDES } from "../data/guides";
import { PRODUCTS, STATS, alternativesFor, productBySlug, productsInCategory, productsInIndustry } from "../data/products";
import { useStore } from "../lib/store";
import { priceLabel, priceUnit } from "../lib/format";
import NotFound from "./NotFound";

function LogoStack({ products, max = 5, size = "sm" }) {
  return (
    <div className="flex -space-x-2.5">
      {products.slice(0, max).map((p, i) => (
        <span key={p.slug} className="rounded-[14px] ring-4 ring-canvas transition-transform hover:-translate-y-1" style={{ zIndex: max - i }}>
          <ProductMark product={p} size={size} />
        </span>
      ))}
      {products.length > max && (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xs font-semibold text-ink-500 shadow-soft ring-4 ring-canvas">+{products.length - max}</span>
      )}
    </div>
  );
}

const SOFTWARE_PRESETS = {
  all: { icon: LayoutGrid, eyebrow: "Directory", title: "All business", accent: "software.", text: `${STATS.products} products from ${STATS.vendors} vendors. Filter by what matters to your team, then add up to four to a comparison.` },
  trending: { icon: Flame, eyebrow: "Trending", title: "What buyers are", accent: "exploring now.", text: "The products people are saving and comparing most often." },
  new: { icon: Sparkles, eyebrow: "Recently added", title: "New in the", accent: "directory.", text: "The latest products added to TripCore." },
  free: { icon: Gift, eyebrow: "Free software", title: "Start for", accent: "free.", text: "Products you can use without paying, either free outright or with a free plan." },
};

export function Software({ preset = "all" }) {
  const cfg = SOFTWARE_PRESETS[preset];
  const sample = preset === "all" ? PRODUCTS : PRODUCTS.filter((p) => (preset === "trending" ? p.trending : preset === "new" ? p.isNew : p.freePlan));
  const tabs = [
    ["all", "/software", "All", LayoutGrid],
    ["trending", "/software/trending", "Trending", Flame],
    ["new", "/software/new", "New", Sparkles],
    ["free", "/software/free", "Free", Gift],
  ];
  return (
    <>
      <PageHero
        eyebrow={cfg.eyebrow}
        title={cfg.title}
        accent={cfg.accent}
        aside={
          <div className="hidden animate-fade-up lg:block">
            <LogoStack products={sample.filter((p) => p.icon)} max={6} size="md" />
          </div>
        }
        actions={
          <div className="inline-flex rounded-full border border-ink-150 bg-white/80 p-1 shadow-soft backdrop-blur">
            {tabs.map(([id, to, label, I]) => (
              <Link key={id} to={to} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition ${id === preset ? "bg-iris-700 text-white shadow-card" : "text-ink-600 hover:text-ink-950"}`}>
                <I className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </div>
        }
      >
        <p>{cfg.text}</p>
      </PageHero>
      <Directory key={preset} preset={preset} />
    </>
  );
}

export function Categories() {
  const [q, setQ] = useState("");
  const match = (c) => !q || `${c.name} ${c.summary}`.toLowerCase().includes(q.toLowerCase());
  return (
    <>
      <PageHero eyebrow="Categories" title="Every kind of business" accent="software.">
        <p>
          {STATS.categories} categories across {CATEGORY_GROUPS.length} areas of the business.
        </p>
        <div className="relative mt-7 max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Filter categories" aria-label="Filter categories" className="input h-12 rounded-full pl-11" />
        </div>
      </PageHero>
      <div className="container-site space-y-16 py-16">
        {CATEGORY_GROUPS.map((g) => {
          const cats = CATEGORIES.filter((c) => c.group === g.id && match(c));
          if (!cats.length) return null;
          return (
            <section key={g.id} className="grid gap-6 lg:grid-cols-[15rem_1fr]">
              <Reveal>
                <h2 className="text-xl font-semibold">{g.name}</h2>
                <p className="mt-1 text-sm text-ink-500">{g.blurb}</p>
              </Reveal>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {cats.map((c, i) => {
                  const items = productsInCategory(c.slug);
                  return (
                    <Reveal key={c.slug} delay={i * 50}>
                      <Link to={`/categories/${c.slug}`} className="spotlight card card-hover group flex h-full flex-col p-5">
                        <div className="relative flex items-start justify-between">
                          <IconTile className="transition-transform duration-300 group-hover:scale-110">
                            <Icon name={c.icon} className="h-5 w-5" />
                          </IconTile>
                          <span className="chip bg-ink-100 text-ink-500">{items.length}</span>
                        </div>
                        <p className="relative mt-4 font-semibold text-ink-950">{c.name}</p>
                        <p className="relative mt-1 flex-1 text-[13px] leading-5 text-ink-500">{c.summary}</p>
                        <div className="relative mt-4 flex -space-x-1.5">
                          {items.slice(0, 5).map((p) => (
                            <span key={p.slug} className="rounded-lg ring-2 ring-white">
                              <ProductMark product={p} size="xs" />
                            </span>
                          ))}
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          );
        })}
        {!CATEGORIES.some(match) && <EmptyState icon={Search} title="No categories match" />}
      </div>
    </>
  );
}

export function Category() {
  const { slug } = useParams();
  const c = categoryBySlug(slug);
  if (!c) return <NotFound />;
  const items = productsInCategory(slug);
  const guide = GUIDES.find((g) => g.category === slug);
  const siblings = CATEGORIES.filter((x) => x.group === c.group && x.slug !== slug);
  const free = items.filter((p) => p.freePlan).length;
  return (
    <>
      <PageHero
        eyebrow={CATEGORY_GROUPS.find((g) => g.id === c.group).name}
        title={c.name}
        accent="software."
        crumbs={[{ to: "/categories", label: "Categories" }, { label: c.name }]}
        aside={
          <div className="glass hidden animate-fade-up p-5 lg:block">
            <LogoStack products={items} max={5} />
            <dl className="mt-5 grid grid-cols-2 gap-6">
              <div>
                <dd className="text-2xl font-semibold text-ink-950">{items.length}</dd>
                <dt className="text-xs text-ink-500">Products</dt>
              </div>
              <div>
                <dd className="text-2xl font-semibold text-ink-950">{free}</dd>
                <dt className="text-xs text-ink-500">With a free plan</dt>
              </div>
            </dl>
          </div>
        }
      >
        <p>{c.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
          {guide && (
            <Link to={`/guides/${guide.slug}`} className="chip bg-ember-50 py-1.5 text-ember-700 ring-1 ring-ember-100 hover:bg-ember-100">
              Buying guide: {guide.title}
            </Link>
          )}
          {siblings.map((s) => (
            <Link key={s.slug} to={`/categories/${s.slug}`} className="chip bg-white/80 py-1.5 text-ink-600 ring-1 ring-ink-150 backdrop-blur hover:text-iris-700 hover:ring-iris-200">
              {s.name}
            </Link>
          ))}
        </div>
      </PageHero>
      <Directory key={slug} lockedCategory={slug} />
    </>
  );
}

export function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Software for how" accent="your industry works.">
        <p>Products whose vendors list them as built for, or widely used in, each industry.</p>
      </PageHero>
      <div className="container-site grid gap-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((ind, i) => {
          const items = productsInIndustry(ind.slug);
          return (
            <Reveal key={ind.slug} delay={(i % 3) * 70}>
              <Link to={`/industries/${ind.slug}`} className="spotlight card card-hover group flex h-full flex-col overflow-hidden p-6">
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-iris-200 to-aqua-200 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-iris-700 text-white transition-transform duration-300 group-hover:rotate-[-6deg]">
                  <Icon name={ind.icon} className="h-5 w-5" />
                </span>
                <h2 className="relative mt-6 text-xl font-semibold">{ind.name}</h2>
                <p className="relative mt-1.5 flex-1 text-sm leading-6 text-ink-500">{ind.summary}</p>
                <div className="relative mt-6 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {items.slice(0, 5).map((p) => (
                      <span key={p.slug} className="rounded-xl ring-2 ring-white">
                        <ProductMark product={p} size="xs" />
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-ink-500 group-hover:text-iris-700">
                    {items.length} products <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

export function Industry() {
  const { slug } = useParams();
  const ind = industryBySlug(slug);
  if (!ind) return <NotFound />;
  return (
    <>
      <PageHero
        eyebrow="Industry"
        title="Software for"
        accent={`${ind.name.toLowerCase()}.`}
        crumbs={[{ to: "/industries", label: "Industries" }, { label: ind.name }]}
        aside={
          <div className="hidden animate-fade-up lg:block">
            <LogoStack products={productsInIndustry(slug)} max={6} size="md" />
          </div>
        }
      >
        <p>{ind.summary}</p>
      </PageHero>
      <Directory key={slug} lockedIndustry={slug} />
    </>
  );
}

export function AlternativesIndex() {
  const [q, setQ] = useState("");
  const list = useMemo(() => PRODUCTS.filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name)), [q]);
  return (
    <>
      <PageHero eyebrow="Alternatives" title="Find a better" accent="alternative.">
        <p>Pick a product you use or are considering. We'll show others that solve the same problem, ranked by shared categories, features and pricing model.</p>
        <div className="relative mt-7 max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Find a product" aria-label="Find a product" className="input h-12 rounded-full pl-11" />
        </div>
      </PageHero>
      <div className="container-site py-16">
        {list.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => (
              <li key={p.slug} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 20) * 20}ms` }}>
                <Link to={`/alternatives/${p.slug}`} className="spotlight card card-hover group flex items-center gap-3 p-3.5">
                  <ProductMark product={p} size="sm" />
                  <span className="relative min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink-950">{p.name}</span>
                    <span className="block text-xs text-ink-400">{categoryBySlug(p.category).name}</span>
                  </span>
                  <ArrowUpRight className="relative h-4 w-4 text-ink-300 transition group-hover:text-iris-600" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={Search} title="No products match" />
        )}
      </div>
    </>
  );
}

export function AlternativesFor() {
  const { slug } = useParams();
  const p = productBySlug(slug);
  if (!p) return <NotFound />;
  const alts = alternativesFor(p, 9);
  return (
    <>
      <PageHero
        eyebrow="Alternatives"
        title={`${p.name}`}
        accent="alternatives."
        crumbs={[{ to: "/alternatives", label: "Alternatives" }, { label: p.name }]}
        aside={
          <div className="glass hidden animate-fade-up items-center gap-4 p-5 lg:flex">
            <ProductMark product={p} size="lg" />
            <div>
              <p className="font-semibold text-ink-950">{p.name}</p>
              <p className="text-sm text-ink-500">
                {priceLabel(p)}
                {priceUnit(p)}
              </p>
            </div>
          </div>
        }
        actions={
          <>
            <Link to={`/compare?p=${[p.slug, ...alts.slice(0, 3).map((a) => a.slug)].join(",")}`} className="btn-glow">
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" /> Compare top 3 with {p.name}
            </Link>
            <Link to={`/software/${p.slug}`} className="btn-secondary">
              View {p.name}
            </Link>
          </>
        }
      >
        <p>Products that do a similar job, starting with those that share {p.name}'s categories, features and pricing model.</p>
      </PageHero>
      <div className="container-site py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {alts.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 60}>
              <ProductCard product={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}

export function Saved() {
  const { saved, toggleSaved, setCompare } = useStore();
  const items = saved.map(productBySlug).filter(Boolean);
  return (
    <>
      <PageHero eyebrow="Your shortlist" title="Saved" accent="products." compact>
        <p>Stored in this browser only. No account, and it won't follow you to other devices.</p>
      </PageHero>
      <div className="container-site py-14">
        {items.length ? (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-lg font-semibold text-ink-950">
                {items.length} saved {items.length === 1 ? "product" : "products"}
              </p>
              {items.length >= 2 && (
                <Link to={`/compare?p=${items.slice(0, 4).map((p) => p.slug).join(",")}`} onClick={() => setCompare(items.slice(0, 4).map((p) => p.slug))} className="btn-glow">
                  <GitCompareArrows className="h-4 w-4" aria-hidden="true" /> Compare {Math.min(items.length, 4)}
                </Link>
              )}
            </div>
            <ul className="space-y-3">
              {items.map((p, i) => (
                <li key={p.slug} className="spotlight card card-hover flex animate-fade-up items-center gap-4 p-4 sm:p-5" style={{ animationDelay: `${i * 40}ms` }}>
                  <ProductMark product={p} />
                  <div className="relative min-w-0 flex-1">
                    <Link to={`/software/${p.slug}`} className="font-semibold text-ink-950 hover:text-iris-700">
                      {p.name}
                    </Link>
                    <p className="truncate text-sm text-ink-500">{p.tagline}</p>
                  </div>
                  <p className="relative hidden text-right text-sm font-semibold text-ink-950 sm:block">
                    {priceLabel(p)}
                    <span className="block text-xs font-normal text-ink-400">{categoryBySlug(p.category).name}</span>
                  </p>
                  <button type="button" onClick={() => toggleSaved(p.slug)} className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-400 transition hover:bg-rose-50 hover:text-rose-500" aria-label={`Remove ${p.name}`}>
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyState
            icon={Bookmark}
            title="Your shortlist is empty"
            action={
              <Link to="/software" className="btn-primary">
                Browse software <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          >
            Tap the bookmark on any product to save it here.
          </EmptyState>
        )}
      </div>
    </>
  );
}
