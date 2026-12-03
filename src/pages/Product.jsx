import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, CircleMinus, CirclePlus, Globe, Layers, MessageSquareDashed, Monitor, Smartphone, Sparkles, Users } from "lucide-react";
import { productBySlug, alternativesFor, featuresForCategory, productsInCategory } from "../data/products";
import { FeatureCoverage, PricingCalculator } from "../components/ProductInsights";
import { categoryBySlug } from "../data/categories";
import { industryBySlug } from "../data/industries";
import ProductCard, { CompareButton, SaveButton } from "../components/ProductCard";
import { Badge, Breadcrumbs, EmptyState, Faq, Notice, ProductMark, Reveal } from "../components/ui";
import { deploymentName, priceLabel, priceUnit, pricingModelName, sizeName } from "../lib/format";
import { useStore } from "../lib/store";
import NotFound from "./NotFound";

const SECTIONS = [
  ["overview", "Overview"],
  ["pricing", "Pricing"],
  ["features", "Features"],
  ["reviews", "Reviews"],
  ["alternatives", "Alternatives"],
  ["faq", "FAQ"],
];

function Section({ id, title, children, aside }) {
  return (
    <section id={id} className="scroll-mt-36 py-12">
      <Reveal className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-semibold sm:text-[1.75rem]">{title}</h2>
        {aside}
      </Reveal>
      {children}
    </section>
  );
}

// Highlights the section whose heading most recently passed under the sticky nav.
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0][0]);
  useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let current = SECTIONS[0][0];
        for (const [id] of SECTIONS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 180) current = id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = SECTIONS[SECTIONS.length - 1][0];
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

function MobileActionBar({ p, url }) {
  const { compare } = useStore();
  if (compare.length > 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-150 bg-white/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-ink-400">Starting at</p>
          <p className="truncate font-semibold text-ink-950">
            {priceLabel(p)}
            <span className="text-xs font-normal text-ink-400">{priceUnit(p)}</span>
          </p>
        </div>
        <SaveButton slug={p.slug} compact />
        <CompareButton slug={p.slug} compact />
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary px-4 py-2.5">
            Visit <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

export default function Product() {
  const { slug } = useParams();
  const p = productBySlug(slug);
  const active = useActiveSection();
  if (!p) return <NotFound />;
  const category = categoryBySlug(p.category);
  const alternatives = alternativesFor(p, 6);
  const categoryFeatures = featuresForCategory(p.category);
  const url = p.website ? `https://${p.website.replace(/^https?:\/\//, "")}` : null;

  const faq = [
    { q: `What is ${p.name}?`, a: `${p.name} is ${category.name.toLowerCase()} software from ${p.vendor}. ${p.tagline}` },
    {
      q: `How much does ${p.name} cost?`,
      a: p.startingPrice
        ? `Listed pricing starts at ${p.startingPrice}${p.priceUnit}, on a ${pricingModelName(p.pricingModel).toLowerCase()} model${p.freePlan ? ", with a free plan available" : ""}. Confirm current pricing with ${p.vendor}, as it hasn't been verified by TripCore.`
        : p.pricingModel === "quote"
        ? `${p.vendor} prices ${p.name} on request, so you'll need a quote.`
        : `${p.name} has a free plan. Paid tiers are priced by usage; check ${p.vendor}'s site for details.`,
    },
    { q: `Does ${p.name} have a free plan or trial?`, a: [p.freePlan ? "Yes, a free plan is listed." : "No free plan is listed.", p.freeTrial ? "A free trial is available." : "A free trial isn't confirmed."].join(" ") },
    { q: `Who is ${p.name} best for?`, a: `${p.bestFor}. It's listed for ${p.sizes.map(sizeName).join(", ").toLowerCase()}.` },
    { q: `Which platforms does ${p.name} support?`, a: `${p.platforms.join(", ")}. Deployment: ${p.deployments.map(deploymentName).join(" and ")}.` },
  ];

  return (
    <>
      {/* Hero */}
      <section className="noise relative -mt-[68px] overflow-hidden border-b border-ink-150/70 pt-[68px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-20 -top-40 h-[28rem] w-[28rem] rounded-full opacity-25 blur-[100px]" style={{ background: p.brandColor }} />
          <div className="absolute -right-20 -top-20 h-[22rem] w-[22rem] rounded-full bg-iris-200 opacity-50 blur-[110px]" />
        </div>
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="container-site relative py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { to: "/software", label: "Software" },
              { to: `/categories/${category.slug}`, label: category.name },
              { label: p.name },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="flex animate-fade-up flex-col gap-6 sm:flex-row sm:items-start">
              <ProductMark product={p} size="xl" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>Not vendor verified</Badge>
                  {p.editorsPick && (
                    <Badge tone="ember">
                      <Sparkles className="h-3 w-3" aria-hidden="true" /> Editor's pick
                    </Badge>
                  )}
                  {p.trending && <Badge tone="iris">Trending</Badge>}
                </div>
                <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{p.name}</h1>
                <p className="mt-2 text-ink-500">
                  by <span className="font-medium text-ink-800">{p.vendor}</span>
                  <span className="mx-2 text-ink-300">·</span>
                  <Link to={`/categories/${category.slug}`} className="link">
                    {category.name}
                  </Link>
                </p>
                <p className="mt-4 max-w-2xl text-xl leading-8 text-ink-700">{p.tagline}</p>
              </div>
            </div>

            <div className="glass w-full animate-fade-up p-5 [animation-delay:120ms] lg:w-80">
              <p className="text-xs uppercase tracking-wider text-ink-400">Starting at</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight text-ink-950">
                {priceLabel(p)}
                <span className="ml-1 text-sm font-normal text-ink-400">{priceUnit(p)}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge>{pricingModelName(p.pricingModel)}</Badge>
                {p.freePlan && <Badge tone="mint">Free plan</Badge>}
                {p.freeTrial && <Badge tone="aqua">Free trial</Badge>}
              </div>
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary mt-5 w-full">
                  Visit {p.website} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <SaveButton slug={p.slug} />
                <CompareButton slug={p.slug} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section nav */}
      <nav className="sticky top-[68px] z-20 border-b border-ink-150/70 bg-canvas/85 backdrop-blur-xl" aria-label="Sections">
        <div className="container-site no-scrollbar flex gap-1 overflow-x-auto py-2">
          {SECTIONS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition ${active === id ? "bg-iris-700 text-white" : "text-ink-500 hover:bg-white hover:text-ink-950"}`}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-site grid gap-x-12 pb-20 lg:grid-cols-[1fr_20rem] lg:pb-0">
        <div className="min-w-0 divide-y divide-ink-150/70">
          <Section id="overview" title={`About ${p.name}`}>
            <Reveal>
              <p className="text-lg leading-8 text-ink-600">{p.description}</p>
            </Reveal>
            <Reveal className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-mint-700">
                  <CirclePlus className="h-4 w-4" aria-hidden="true" /> Strengths
                </p>
                <ul className="mt-4 space-y-3">
                  {p.strengths.map((s) => (
                    <li key={s} className="flex gap-3 text-[15px] text-ink-700">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-mint-500" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-rose-500">
                  <CircleMinus className="h-4 w-4" aria-hidden="true" /> Limitations
                </p>
                <ul className="mt-4 space-y-3">
                  {p.limitations.map((s) => (
                    <li key={s} className="flex gap-3 text-[15px] text-ink-700">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-rose-400" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <p className="mt-3 text-xs text-ink-400">TripCore editorial summary from public product information, not user reviews.</p>
            <Reveal className="mt-8 rounded-2xl bg-gradient-to-br from-iris-50 via-white to-aqua-50 p-6 ring-1 ring-iris-100">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-iris-600">Best for</p>
              <p className="mt-2 text-xl font-semibold text-ink-950">{p.bestFor}</p>
            </Reveal>
          </Section>

          <Section id="pricing" title="Pricing and plans">
            {p.plans.length > 0 ? (
              <div className={`grid grid-cols-2 gap-3 ${p.plans.length >= 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
                {p.plans.map((plan, i) => {
                  const [amount, ...unit] = plan.price.split("/");
                  const featured = i === 1 && p.plans.length > 2;
                  return (
                    <Reveal key={plan.name} delay={i * 60} className={`relative rounded-2xl p-5 ${featured ? "border border-iris-200 bg-gradient-to-b from-iris-50 to-white shadow-lift" : "card"}`}>
                      {featured && <span className="chip absolute right-4 top-4 bg-iris-700 text-white">Entry paid</span>}
                      <p className={`text-sm font-medium ${featured ? "text-iris-700" : "text-ink-500"}`}>{plan.name}</p>
                      <p className={`mt-3 text-2xl font-semibold tracking-tight text-ink-950`}>{amount}</p>
                      <p className={`text-xs ${featured ? "text-ink-400" : "text-ink-400"}`}>{unit.length ? `/${unit.join("/")}` : " "}</p>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="card p-5">
                  <p className="text-sm text-ink-500">Starting price</p>
                  <p className="mt-2 text-2xl font-semibold text-ink-950">
                    {priceLabel(p)}
                    <span className="text-sm font-normal text-ink-400">{priceUnit(p)}</span>
                  </p>
                </div>
                <div className="card p-5">
                  <p className="text-sm text-ink-500">Pricing model</p>
                  <p className="mt-2 text-2xl font-semibold text-ink-950">{pricingModelName(p.pricingModel)}</p>
                </div>
                <div className="card p-5">
                  <p className="text-sm text-ink-500">Try it first</p>
                  <p className="mt-2 text-[15px] font-medium text-ink-950">{p.freePlan ? "Free plan available" : "No free plan"}</p>
                  <p className="text-sm text-ink-500">{p.freeTrial ? "Free trial available" : "Trial not confirmed"}</p>
                </div>
              </div>
            )}
            <PricingCalculator product={p} />
            <div className="mt-4">
              <Notice tone="warn">Prices are the vendor's published list prices, gathered from public information and not verified by TripCore. Taxes, promotions and add-ons aren't included, so confirm with {p.vendor} before you buy.</Notice>
            </div>
          </Section>

          <Section id="features" title="Features" aside={<span className="text-sm text-ink-400">{p.features.length} listed</span>}>
            <div className="mb-6">
              <FeatureCoverage
                have={p.features.filter((f) => categoryFeatures.includes(f)).length}
                total={categoryFeatures.length}
                average={(() => {
                  const peers = productsInCategory(p.category);
                  return peers.reduce((n, o) => n + o.features.filter((f) => categoryFeatures.includes(f)).length, 0) / Math.max(1, peers.length);
                })()}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categoryFeatures.map((f, i) => {
                const has = p.features.includes(f);
                return (
                  <span
                    key={f}
                    className={`inline-flex animate-fade-up items-center gap-2 rounded-full px-4 py-2 text-sm ${has ? "bg-white text-ink-900 shadow-soft ring-1 ring-ink-150" : "bg-ink-100/70 text-ink-400 line-through decoration-ink-300"}`}
                    style={{ animationDelay: `${i * 20}ms` }}
                  >
                    {has && <Check className="h-3.5 w-3.5 text-mint-500" strokeWidth={3} aria-hidden="true" />}
                    {f}
                    {!has && <span className="sr-only">(not listed)</span>}
                  </span>
                );
              })}
              {p.features
                .filter((f) => !categoryFeatures.includes(f))
                .map((f) => (
                  <span key={f} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-ink-900 shadow-soft ring-1 ring-ink-150">
                    <Check className="h-3.5 w-3.5 text-mint-500" strokeWidth={3} aria-hidden="true" />
                    {f}
                  </span>
                ))}
            </div>
            <p className="mt-4 text-xs text-ink-400">Crossed-out features are offered by other {category.name.toLowerCase()} products but aren't listed for {p.name}.</p>
          </Section>

          <Section id="reviews" title="Reviews">
            <EmptyState
              icon={MessageSquareDashed}
              title="No reviews yet"
              action={
                <Link to="/review-guidelines" className="btn-secondary">
                  How reviews will work
                </Link>
              }
            >
              {p.name} has no ratings on TripCore. A score appears only once verified reviews are published. We'll never show one without them.
            </EmptyState>
          </Section>

          <Section
            id="alternatives"
            title={`${p.name} alternatives`}
            aside={
              <Link to={`/alternatives/${p.slug}`} className="link inline-flex items-center gap-1 text-sm">
                See all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {alternatives.slice(0, 4).map((a, i) => (
                <Reveal key={a.slug} delay={i * 60}>
                  <ProductCard product={a} />
                </Reveal>
              ))}
            </div>
            <Link to={`/compare?p=${[p.slug, ...alternatives.slice(0, 3).map((a) => a.slug)].join(",")}`} className="btn-glow mt-6">
              Compare {p.name} with the top 3 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Section>

          <Section id="faq" title="Frequently asked questions">
            <Faq items={faq} />
          </Section>
        </div>

        <aside className="py-12">
          <div className="space-y-4 lg:sticky lg:top-36">
            <div className="card p-6">
              <h2 className="text-sm font-semibold">Product facts</h2>
              <dl className="mt-5 space-y-5 text-sm">
                <div className="flex gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-ink-400">Company size</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {p.sizes.map((s) => (
                        <Badge key={s}>{sizeName(s)}</Badge>
                      ))}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-ink-400">Platforms</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {p.platforms.map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-ink-400">Deployment</dt>
                    <dd className="mt-1 text-ink-800">{p.deployments.map(deploymentName).join(", ")}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-ink-400">Listed in</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {p.categories.map((c) => (
                        <Link key={c} to={`/categories/${c}`} className="chip bg-iris-50 text-iris-700 ring-1 ring-iris-100 transition hover:bg-iris-100">
                          {categoryBySlug(c)?.name ?? c}
                        </Link>
                      ))}
                    </dd>
                  </div>
                </div>
                {p.industries.length > 0 && (
                  <div className="flex gap-3">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-ink-400">Industries</dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {p.industries.map((i) => (
                          <Link key={i} to={`/industries/${i}`} className="chip bg-ink-100 text-ink-600 transition hover:bg-ink-150">
                            {industryBySlug(i)?.name ?? i}
                          </Link>
                        ))}
                      </dd>
                    </div>
                  </div>
                )}
                {url && (
                  <div className="flex gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-ink-400">Website</dt>
                      <dd className="mt-1">
                        <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="link">
                          {p.website}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-aqua-100 bg-gradient-to-br from-aqua-50 via-white to-iris-50 p-6">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aqua-300 opacity-40 blur-3xl" aria-hidden="true" />
              <p className="relative font-semibold text-ink-950">Work at {p.vendor}?</p>
              <p className="relative mt-1.5 text-sm text-ink-500">Claim this listing for free to correct facts and reply to reviews.</p>
              <Link to={`/vendors/claim-listing?product=${p.slug}`} className="btn-primary relative mt-5 w-full">
                Claim this listing
              </Link>
            </div>
          </div>
        </aside>
      </div>
      <MobileActionBar p={p} url={url} />
    </>
  );
}
