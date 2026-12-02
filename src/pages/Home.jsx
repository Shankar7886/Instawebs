import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Ban,
  Bookmark,
  Check,
  Command,
  Eye,
  Filter,
  GitCompareArrows,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { CATEGORIES, CATEGORY_GROUPS, categoryBySlug } from "../data/categories";
import { INDUSTRIES } from "../data/industries";
import { PRODUCTS, POPULAR_COMPARISONS, STATS, productBySlug, productsInCategory, productsInIndustry } from "../data/products";
import { GUIDES } from "../data/guides";
import ProductCard from "../components/ProductCard";
import ShortlistBuilder from "../components/ShortlistBuilder";
import { HeroShowcase, RotatingWord, SCENES, SCENE_MS, useScene } from "../components/HeroStage";
import Icon from "../components/Icon";
import { Aurora, IconTile, LogoMark, ProductMark, Reveal, SectionHeader } from "../components/ui";
import { formatDate, priceLabel, priceUnit } from "../lib/format";

const POPULAR = ["crm-software", "project-management", "accounting-software", "help-desk", "ecommerce"];

/* ---------------- Hero ---------------- */

function HeroSearch() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        navigate(`/software${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
      }}
      className="group relative"
    >
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-iris-300 via-[#f5c4ff] to-aqua-300 opacity-40 blur-lg transition-opacity duration-500 group-focus-within:opacity-80" />
      <div className="relative flex items-center gap-2 rounded-full border border-white bg-white/90 p-2 shadow-float backdrop-blur-xl">
        <Search className="ml-3 h-5 w-5 shrink-0 text-ink-400" aria-hidden="true" />
        <label htmlFor="hero-search" className="sr-only">
          Search software
        </label>
        <input
          id="hero-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try “CRM”, “payroll” or “Kanban”"
          className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-[15px] text-ink-950 placeholder:text-ink-400 focus:outline-none"
        />
        <span className="hidden items-center gap-1 rounded-md border border-ink-150 px-1.5 py-0.5 text-[10px] text-ink-400 sm:inline-flex">
          <Command className="h-2.5 w-2.5" aria-hidden="true" />K
        </span>
        <button type="submit" className="btn-primary h-11 px-6">
          Search
        </button>
      </div>
    </form>
  );
}

function Hero() {
  const [paused, setPaused] = useState(false);
  const [scene, setScene] = useScene(paused);
  return (
    <section className="noise relative -mt-[68px] overflow-hidden pt-[68px]">
      <Aurora intensity={0.85} />
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />

      <div className="container-site relative grid grid-cols-1 items-center gap-12 pb-16 pt-10 sm:pt-14 lg:min-h-[min(calc(100svh-120px),780px)] lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-14 lg:pt-6">
        <div className="min-w-0 animate-fade-up text-center lg:text-left">
          <Link
            to="/about#launch-status"
            className="group mb-7 inline-flex items-center gap-2 rounded-full border border-ink-150 bg-white/80 py-1 pl-1 pr-3 text-xs text-ink-600 shadow-soft backdrop-blur transition hover:border-iris-200"
          >
            <span className="rounded-full bg-gradient-to-r from-iris-600 to-aqua-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">Independent</span>
            {STATS.products} tools · nobody pays to rank
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>

          <h1 className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl xl:text-[4.1rem]">
            Find the
            <br />
            <RotatingWord index={scene} />
            <br />
            <span className="sm:whitespace-nowrap">your team will love.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-ink-500 lg:mx-0">
            Every leading business tool in one calm place. Compare real plans side by side, then shortlist with confidence.
          </p>

          <div className="mx-auto mt-8 max-w-xl lg:mx-0" onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
            <HeroSearch />
          </div>

          <div className="no-scrollbar -mx-4 mt-5 flex justify-start gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:justify-start" role="tablist" aria-label="Explore by category">
            {SCENES.map((s, i) => (
              <button
                key={s.word}
                type="button"
                role="tab"
                aria-selected={i === scene}
                onClick={() => {
                  setScene(i);
                  setPaused(true);
                }}
                className={`relative shrink-0 overflow-hidden whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${i === scene ? "border-ink-950 bg-ink-950 text-white" : "border-ink-150 bg-white/70 text-ink-600 backdrop-blur hover:border-ink-300 hover:text-ink-950"}`}
              >
                {s.word.replace(/^\w/, (c) => c.toUpperCase())}
                {i === scene && !paused && (
                  <motion.span key={scene} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SCENE_MS / 1000, ease: "linear" }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-iris-400 to-aqua-400" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0 animate-fade-up [animation-delay:200ms]">
          <HeroShowcase index={scene} />
        </div>
      </div>
    </section>
  );
}

function BuilderSection() {
  return (
    <section className="relative overflow-x-clip py-20 sm:py-28">
      <div className="container-site">
        <SectionHeader center eyebrow="Try it now" title="Build a shortlist" accent="in seconds." text="Filter, tap the tools you like, and compare them side by side. No sign-up needed." />
        <ShortlistBuilder />
        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 items-center justify-center gap-x-6 gap-y-8 sm:flex sm:gap-x-10">
          {[
            [STATS.products, "products"],
            [STATS.categories, "categories"],
            [STATS.vendors, "vendors"],
            [0, "paid rankings"],
          ].map(([n, l], i) => (
            <div key={l} className="flex items-center justify-center gap-10">
              {i > 0 && <span className="hidden h-8 w-px bg-ink-200 sm:block" aria-hidden="true" />}
              <div className="text-center">
                <dd className="text-3xl font-semibold tracking-tight text-ink-950">{n}</dd>
                <dt className="text-sm text-ink-500">{l}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- Logo marquee ---------------- */

function LogoMarquee() {
  const withIcons = PRODUCTS.filter((p) => p.icon);
  const half = Math.ceil(withIcons.length / 2);
  const rows = [withIcons.slice(0, half), withIcons.slice(half)];
  return (
    <section className="border-y border-ink-150/70 bg-white py-12">
      <p className="mb-8 text-center text-sm text-ink-500">Compare the tools teams already rely on</p>
      <div className="mask-fade-x space-y-4 overflow-hidden">
        {rows.map((row, r) => (
          <div key={r} className={`flex w-max gap-4 animate-marquee ${r === 1 ? "[animation-direction:reverse]" : ""}`}>
            {[...row, ...row].map((p, i) => (
              <Link
                key={p.slug + i}
                to={`/software/${p.slug}`}
                tabIndex={i >= row.length ? -1 : 0}
                aria-hidden={i >= row.length}
                className="flex items-center gap-3 rounded-full border border-ink-150/80 bg-canvas py-2 pl-2 pr-5 transition hover:border-iris-200 hover:bg-white hover:shadow-card"
              >
                <ProductMark product={p} size="xs" />
                <span className="whitespace-nowrap text-sm font-medium text-ink-700">{p.name}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Bento ---------------- */

/* ---------------- Categories ---------------- */

function CategoryExplorer() {
  const [group, setGroup] = useState("all");
  const cats = group === "all" ? CATEGORIES.slice(0, 12) : CATEGORIES.filter((c) => c.group === group);
  return (
    <section className="relative overflow-hidden border-y border-ink-150/70 bg-white py-20 sm:py-28">
      <div className="bg-dots mask-radial pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-site relative">
        <SectionHeader
          eyebrow="Browse"
          title="Find your"
          accent="category."
          text={`${STATS.categories} categories across ${CATEGORY_GROUPS.length} areas of the business.`}
          action={
            <Link to="/categories" className="btn-secondary">
              All categories <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4">
          {[{ id: "all", name: "Popular" }, ...CATEGORY_GROUPS].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              aria-pressed={group === g.id}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${group === g.id ? "bg-ink-950 text-white shadow-card" : "border border-ink-150 bg-white text-ink-600 hover:border-ink-300"}`}
            >
              {g.name}
            </button>
          ))}
        </div>
        <div key={group} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cats.map((c, i) => {
            const items = productsInCategory(c.slug);
            return (
              <Link
                key={c.slug}
                to={`/categories/${c.slug}`}
                className="spotlight card card-hover group flex animate-fade-up flex-col p-4 sm:p-5"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="relative flex items-start justify-between">
                  <IconTile className="transition-transform duration-300 group-hover:scale-110">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </IconTile>
                  <ArrowUpRight className="h-4 w-4 text-ink-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris-600" aria-hidden="true" />
                </div>
                <p className="relative mt-5 font-semibold text-ink-950">{c.name}</p>
                <p className="relative mt-1 hidden text-[13px] leading-5 text-ink-500 sm:line-clamp-2">{c.summary}</p>
                <div className="relative mt-5 flex items-center justify-between">
                  <div className="flex -space-x-1.5">
                    {items.slice(0, 3).map((p) => (
                      <span key={p.slug} className="rounded-lg ring-2 ring-white">
                        <ProductMark product={p} size="xs" />
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-ink-400">{items.length} products</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Picks ---------------- */

function EditorsPicks() {
  const picks = PRODUCTS.filter((p) => p.editorsPick).slice(0, 6);
  return (
    <section className="container-site py-20 sm:py-28">
      <SectionHeader
        eyebrow="Editor's shortlist"
        title="Great places"
        accent="to start."
        text="Products our editors found clear to evaluate and well documented. A starting point for research, not a ranking."
        action={
          <Link to="/software" className="btn-secondary">
            Browse all {STATS.products} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="rail gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((p, i) => (
          <Reveal key={p.slug} delay={i * 60}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Comparisons ---------------- */

function Comparisons() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <Aurora intensity={0.55} />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12] invert" />
      <div className="container-site relative">
        <Reveal className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-iris-300">Head to head</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl lg:text-[2.75rem]">
              Popular <span className="serif-accent text-iris-200">comparisons.</span>
            </h2>
            <p className="mt-4 text-lg text-ink-300">The matchups buyers ask about most, ready to open in one click.</p>
          </div>
          <Link to="/compare" className="btn bg-white text-ink-950 hover:bg-ink-100">
            Build your own <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="rail sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_COMPARISONS.map((slugs, i) => {
            const items = slugs.map(productBySlug);
            return (
              <Reveal key={slugs.join()} delay={i * 50}>
                <Link
                  to={`/compare?p=${slugs.join(",")}`}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <div className="flex items-center">
                    {items.map((p, j) => (
                      <span key={p.slug} className="flex items-center">
                        {j > 0 && <span className="mx-1.5 text-[10px] font-semibold uppercase text-ink-400">vs</span>}
                        <ProductMark product={p} size="sm" />
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-sm font-medium leading-6 text-white">{items.map((p) => p.name).join(" vs ")}</p>
                  <p className="mt-3 flex items-center justify-between text-xs text-ink-400">
                    {categoryBySlug(items[0].category).name}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */

/* ---------------- Trust ---------------- */

/* ---------------- Process ---------------- */

/* ---------------- Guides ---------------- */

/* ---------------- Vendor CTA ---------------- */

function VendorCta() {
  return (
    <section className="container-site py-24 sm:py-28">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-ink-150 bg-white p-8 shadow-float sm:p-14">
        <Aurora intensity={0.9} />
        <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-4">For software vendors</p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              Make sure buyers see <span className="serif-accent text-iris-600">the right facts.</span>
            </h2>
            <ul className="mt-7 grid gap-3 text-[15px] text-ink-700 sm:grid-cols-2">
              {["Claiming a listing is free", "Correct facts and pricing", "Reply publicly to reviews", "Sponsored slots always labelled"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-mint-50 text-mint-600 ring-1 ring-mint-100">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <Link to="/vendors/claim-listing" className="btn-glow px-7 py-3.5 text-[15px]">
              Claim your listing <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/vendors" className="btn-secondary px-7 py-3.5 text-[15px]">
              How listing works
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <CategoryExplorer />
      <EditorsPicks />
      <BuilderSection />
      <Comparisons />
      <VendorCta />
    </>
  );
}
