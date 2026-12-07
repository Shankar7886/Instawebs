import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Briefcase, Building2, Clock, Eye, Handshake, HeartHandshake, Mail, MapPin, MessageSquareDashed, Phone, Receipt, Scale, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";
import { Aurora, Counter, EmptyState, IconTile, LogoMark, Notice, PageHero, ProductMark, Reveal } from "../components/ui";
import DemoForm from "../components/DemoForm";
import ProductCard from "../components/ProductCard";
import { GUIDES } from "../data/guides";
import { PRODUCTS, STATS } from "../data/products";
import { categoryBySlug } from "../data/categories";
import { INDUSTRIES } from "../data/industries";
import { SITE, isPlaceholder } from "../data/site";
import { formatDate } from "../lib/format";
import NotFound from "./NotFound";
import { ArtCompass, ArtConnections, ArtGrowth, ArtSpark, ArtTarget, ConnectionArt, TiltCard } from "../components/AboutArt";

function Blocks({ body }) {
  return body.map((b, i) => {
    if (b.h) return <h2 key={i}>{b.h}</h2>;
    if (b.ul)
      return (
        <ul key={i}>
          {b.ul.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      );
    if (b.ol)
      return (
        <ol key={i}>
          {b.ol.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      );
    return <p key={i}>{b.p}</p>;
  });
}

const GUIDE_GRADIENTS = ["from-iris-200 via-[#f3e3c8] to-aqua-200", "from-aqua-200 via-iris-100 to-ember-100", "from-ember-100 via-[#f7e7d3] to-iris-200", "from-mint-100 via-aqua-100 to-iris-200"];

export function Reviews() {
  const recent = PRODUCTS.filter((p) => p.isNew).slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Reviews" title="Reviews from people who" accent="actually use it.">
        <p>Review collection opens at launch. Until then, every product shows “No reviews yet”, not ratings we can't stand behind.</p>
      </PageHero>
      <section className="container-site py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BadgeCheck, title: "Verified users", text: "Reviewers confirm they use the product at work." },
            { icon: Scale, title: "Balanced questions", text: "Every review covers strengths, weaknesses and fit." },
            { icon: Eye, title: "Moderated in public", text: "We publish our rules, and why a review was rejected." },
            { icon: ShieldCheck, title: "No vendor control", text: "Vendors can reply, but can't edit, hide or remove reviews." },
          ].map((r, i) => (
            <Reveal key={r.title} delay={i * 70} className="spotlight card p-6">
              <IconTile>
                <r.icon className="h-5 w-5" aria-hidden="true" />
              </IconTile>
              <h2 className="relative mt-5 font-semibold">{r.title}</h2>
              <p className="relative mt-1.5 text-sm leading-6 text-ink-500">{r.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <EmptyState
            icon={MessageSquareDashed}
            title="No reviews published yet"
            action={
              <Link to="/review-guidelines" className="btn-secondary">
                Read the review guidelines
              </Link>
            }
          >
            We'll invite verified users to review products when the directory launches.
          </EmptyState>
        </div>
      </section>
      <section className="border-t border-ink-150/70 bg-white py-16">
        <div className="container-site">
          <h2 className="mb-8 text-2xl font-semibold">
            Recently <span className="serif-accent text-iris-600">added</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Guides() {
  const kinds = ["All", ...new Set(GUIDES.map((g) => g.kind))];
  const [kind, setKind] = useState("All");
  const list = GUIDES.filter((g) => kind === "All" || g.kind === kind);
  const [lead, ...rest] = list;
  return (
    <>
      <PageHero eyebrow="Guides" title="Buying guides" accent="and research.">
        <p>Practical advice for choosing, trialling and paying for business software.</p>
      </PageHero>
      <div className="container-site py-12">
        <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto">
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              aria-pressed={kind === k}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${kind === k ? "bg-iris-700 text-white shadow-card" : "border border-ink-150 bg-white text-ink-600 hover:border-ink-300"}`}
            >
              {k}
            </button>
          ))}
        </div>
        {lead && (
          <Link to={`/guides/${lead.slug}`} key={lead.slug} className="group mb-6 grid animate-fade-up overflow-hidden rounded-3xl border border-ink-150 bg-white shadow-card transition hover:shadow-lift md:grid-cols-[1.1fr_1fr]">
            <div className={`relative min-h-64 overflow-hidden bg-gradient-to-br ${GUIDE_GRADIENTS[0]}`}>
              <div className="bg-grid absolute inset-0 opacity-60" />
              <LogoMark className="absolute -bottom-10 -right-10 h-56 w-56 opacity-10 transition-transform duration-700 group-hover:rotate-90" />
              <p className="absolute bottom-8 left-8 font-serif text-7xl italic text-ink-950/80">{lead.readMins}′</p>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="chip w-fit bg-iris-50 text-iris-700 ring-1 ring-iris-100">{lead.kind}</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight group-hover:text-iris-700">{lead.title}</h2>
              <p className="mt-3 leading-7 text-ink-500">{lead.excerpt}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink-950">
                Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </p>
            </div>
          </Link>
        )}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((g, i) => (
            <Reveal key={g.slug} delay={(i % 3) * 70}>
              <Link to={`/guides/${g.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className={`relative h-32 bg-gradient-to-br ${GUIDE_GRADIENTS[(i + 1) % GUIDE_GRADIENTS.length]}`}>
                  <div className="bg-grid absolute inset-0 opacity-50" />
                  <p className="absolute bottom-4 left-5 font-serif text-4xl italic text-ink-950/70">{g.readMins}′</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-medium text-iris-600">{g.kind}</span>
                  <h2 className="mt-2 text-lg font-semibold leading-snug group-hover:text-iris-700">{g.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-ink-500">{g.excerpt}</p>
                  <p className="mt-5 text-xs text-ink-400">
                    {formatDate(g.date)} · {g.readMins} min read
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}

export function Guide() {
  const { slug } = useParams();
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return <NotFound />;
  const idx = GUIDES.indexOf(g);
  const next = GUIDES[(idx + 1) % GUIDES.length];
  const related = g.category ? PRODUCTS.filter((p) => p.categories.includes(g.category)).slice(0, 4) : PRODUCTS.filter((p) => p.editorsPick).slice(0, 4);
  return (
    <article>
      <header className="noise relative -mt-[68px] overflow-hidden border-b border-ink-150/70 pt-[68px]">
        <Aurora intensity={0.6} />
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="container-site relative max-w-3xl animate-fade-up py-16 sm:py-20">
          <Link to="/guides" className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-500 transition hover:text-ink-950">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All guides
          </Link>
          <span className="chip block w-fit bg-white/80 text-iris-700 ring-1 ring-iris-100 backdrop-blur">{g.kind}</span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl">{g.title}</h1>
          <p className="mt-5 text-xl leading-8 text-ink-500">{g.excerpt}</p>
          <div className="mt-8 flex items-center gap-3 text-sm text-ink-500">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-ink-150">
              <LogoMark className="h-4 w-4" />
            </span>
            <span>
              <span className="block font-medium text-ink-900">TripCore editorial team</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {g.readMins} min read · {formatDate(g.date)}
              </span>
            </span>
          </div>
        </div>
      </header>
      <div className="container-site max-w-3xl py-14">
        <div className="prose-site">
          <Blocks body={g.body} />
        </div>
        <div className="mt-14 rounded-3xl border border-ink-150 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-semibold">{g.category ? `${categoryBySlug(g.category).name} products to compare` : "Good places to start"}</h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {related.map((p) => (
              <Link key={p.slug} to={`/software/${p.slug}`} className="group flex min-w-0 items-center gap-3 rounded-2xl p-3 transition hover:bg-ink-50">
                <ProductMark product={p} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink-950">{p.name}</span>
                  <span className="block truncate text-xs text-ink-400">{p.tagline}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-300 group-hover:text-iris-600" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
        <Link to={`/guides/${next.slug}`} className="group mt-6 flex items-center justify-between gap-4 rounded-3xl border border-iris-100 bg-gradient-to-r from-iris-50 to-aqua-50 p-7 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
          <span>
            <span className="block text-xs uppercase tracking-[0.18em] text-iris-600">Next guide</span>
            <span className="mt-1 block text-lg font-semibold text-ink-950">{next.title}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

const WHY_US = [
  { icon: Briefcase, title: "Professional and dedicated approach", text: "Every engagement gets our full attention, from the first conversation to long after delivery." },
  { icon: HeartHandshake, title: "Customer-focused services", text: "We start with what you need, and shape the solution around it." },
  { icon: ShieldCheck, title: "Transparency and reliability", text: "Clear communication, honest timelines, and promises we keep." },
  { icon: TrendingUp, title: "Innovation and continuous growth", text: "We keep learning, improving and bringing fresh ideas to the table." },
  { icon: Handshake, title: "Long-term business relationships", text: "We measure success by the partnerships that last, not single projects." },
];

const BELIEFS = [
  { art: ArtConnections, word: "Connections", title: "Building meaningful connections", tint: "from-iris-50 to-white" },
  { art: ArtGrowth, word: "Opportunities", title: "Creating new opportunities", tint: "from-aqua-50 to-white" },
  { art: ArtSpark, word: "Experiences", title: "Delivering experiences that make a difference", tint: "from-iris-50 via-aqua-50/60 to-white" },
];

function ValuesMarquee() {
  const words = ["Meaningful connections", "New opportunities", "Experiences that matter", "Trust", "Innovation", "Strong partnerships"];
  const row = [...words, ...words];
  return (
    <div className="mask-fade-x overflow-hidden border-y border-ink-150/70 bg-white py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className={`text-3xl tracking-tight sm:text-4xl ${i % 2 ? "font-semibold text-ink-950" : "serif-accent text-gradient"}`}>{w}</span>
            <Sparkles className="h-5 w-5 text-aqua-500" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <>
      {/* Hero */}
      <section className="noise relative -mt-[68px] overflow-hidden pt-[68px]">
        <Aurora intensity={0.9} />
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="container-site relative grid grid-cols-1 items-center gap-6 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
          <div className="min-w-0 animate-fade-up">
            <p className="eyebrow">About our company</p>
            <h1 className="mt-5 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl xl:text-7xl">
              Welcome to
              <br />
              <span className="serif-accent text-gradient pr-2">TripCore</span>
              <br />
              Technologies.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-ink-500">
              We believe in building meaningful connections, creating new opportunities, and delivering experiences that make a difference.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#vision" className="btn-secondary">
                Our vision
              </a>
            </div>
          </div>
          <div className="min-w-0">
            <ConnectionArt />
          </div>
        </div>
      </section>

      <ValuesMarquee />

      {/* What we believe */}
      <section className="container-site py-20 sm:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow justify-center">What we believe</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Three ideas behind <span className="serif-accent text-gradient">everything we do.</span>
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {BELIEFS.map((b, i) => (
            <Reveal key={b.word} delay={i * 110}>
              <TiltCard className={`spotlight group relative h-full overflow-hidden rounded-[2rem] border border-white bg-gradient-to-b ${b.tint} p-7 shadow-card ring-1 ring-ink-150/60 transition-shadow duration-500 hover:shadow-lift`}>
                <div className="relative mx-auto h-44 w-full max-w-[13rem] transition-transform duration-700 group-hover:scale-105">
                  <b.art />
                </div>
                <p className="relative mt-6 font-serif text-sm italic text-aqua-600">0{i + 1} — {b.word}</p>
                <p className="relative mt-2 text-xl font-semibold leading-snug tracking-tight text-ink-950">{b.title}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Vision & mission */}
      <section id="vision" className="relative scroll-mt-24 overflow-hidden border-y border-ink-150/70 bg-gradient-to-b from-white to-canvas py-20 sm:py-28">
        <div className="bg-dots mask-radial pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-site relative grid gap-6 lg:grid-cols-2">
          {[
            {
              id: "vision",
              label: "Our vision",
              icon: Eye,
              art: ArtCompass,
              body: (
                <>
                  To build a trusted and innovative company focused on <span className="serif-accent text-gradient">growth, customer satisfaction,</span> and long-term relationships.
                </>
              ),
              bg: "from-aqua-50 via-white to-white",
            },
            {
              id: "mission",
              label: "Our mission",
              icon: Target,
              art: ArtTarget,
              body: (
                <>
                  To create value through <span className="serif-accent text-gradient">quality services, smart solutions,</span> and strong partnerships.
                </>
              ),
              bg: "from-iris-50 via-white to-white",
            },
          ].map((c, i) => (
            <Reveal key={c.id} delay={i * 100}>
              <TiltCard className={`group relative h-full overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br ${c.bg} p-8 shadow-float ring-1 ring-ink-150/60 sm:p-10`}>
                <span className="pointer-events-none absolute right-8 top-2 font-serif text-[9rem] leading-none text-iris-100" aria-hidden="true">“</span>
                <div className="relative flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-iris-600 shadow-soft ring-1 ring-ink-150/70">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-iris-700">{c.label}</p>
                </div>
                <div className="relative mt-8 grid items-center gap-6 sm:grid-cols-[1fr_9rem]">
                  <p className="text-2xl font-medium leading-snug tracking-tight text-ink-950 sm:text-[1.75rem]">{c.body}</p>
                  <div className="mx-auto h-36 w-36 transition-transform duration-700 group-hover:scale-110">
                    <c.art />
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us: bento */}
      <section className="container-site py-20 sm:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Why choose us</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Built on trust, <span className="serif-accent text-gradient">made for the long run.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink-500">Five promises that shape how we work with every customer and partner.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {WHY_US.map((w, i) => {
            const big = i < 2;
            return (
              <Reveal key={w.title} delay={i * 80} className={big ? "lg:col-span-3" : "lg:col-span-2"}>
                <div className={`spotlight card card-hover group relative h-full overflow-hidden p-7 ${big ? "sm:p-9" : ""}`}>
                  <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100 ${i % 2 ? "bg-aqua-100" : "bg-iris-100"}`} aria-hidden="true" />
                  <div className="relative flex items-start justify-between">
                    <span className={`inline-flex items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lift transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${big ? "h-14 w-14" : "h-12 w-12"} ${i % 2 ? "from-aqua-400 to-aqua-600" : "from-iris-500 to-iris-700"}`}>
                      <w.icon className={big ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-4xl italic text-ink-150 transition-colors duration-500 group-hover:text-aqua-300">0{i + 1}</span>
                  </div>
                  <p className={`relative mt-8 font-semibold leading-snug tracking-tight text-ink-950 ${big ? "text-2xl" : "text-lg"}`}>{w.title}</p>
                  <p className="relative mt-2 text-sm leading-6 text-ink-500">{w.text}</p>
                </div>
              </Reveal>
            );
          })}
          <Reveal delay={400} className="sm:col-span-2 lg:col-span-6">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-iris-200 bg-iris-50/60 px-7 py-5 sm:flex-row sm:items-center">
              <p className="text-ink-700">
                <span className="font-semibold text-ink-950">Want to work with us?</span> We'd love to hear about your goals.
              </p>
              <Link to="/contact" className="link inline-flex items-center gap-1">
                Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we're building */}
      <section className="relative overflow-hidden border-t border-ink-150/70 bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow justify-center">What we're building</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              An honest place to shortlist <span className="serif-accent text-gradient">business software.</span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-500">{SITE.name} helps businesses of every size find the software they need, compare it fairly and decide with confidence.</p>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-ink-150 bg-ink-150 shadow-card md:grid-cols-5">
            {[
              [STATS.products, "Products profiled"],
              [STATS.vendors, "Vendors"],
              [STATS.categories, "Categories"],
              [INDUSTRIES.length, "Industries"],
              [0, "Paid rankings"],
            ].map(([n, l], i) => (
              <div key={l} className={`spotlight bg-white px-6 py-8 ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}>
                <dd className="relative text-5xl font-semibold tracking-tight text-ink-950">
                  <Counter to={n} />
                </dd>
                <dt className="relative mt-2 text-sm text-ink-500">{l}</dt>
              </div>
            ))}
          </dl>
          <div id="launch-status" className="mt-6 scroll-mt-28">
            <Notice tone="warn">
              <strong>Launch status:</strong> this site is a pre-launch preview. Product facts come from each vendor's public information and haven't been verified with vendors yet. No reviews have been collected, forms stay in your browser, and nothing can be bought.
            </Notice>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-site py-20">
        <div className="noise relative overflow-hidden rounded-[2.5rem] border border-white bg-gradient-to-br from-iris-100 via-[#f7f1e6] to-aqua-100 px-8 py-16 text-center shadow-float sm:px-16 sm:py-20">
          <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 animate-aurora rounded-full bg-iris-200/60 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 animate-aurora rounded-full bg-aqua-300/50 blur-3xl [animation-delay:-7s]" aria-hidden="true" />
          <span className="relative mx-auto flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-white shadow-lift">
            <LogoMark className="h-9 w-9" />
          </span>
          <h2 className="relative mx-auto mt-8 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Let's build something <span className="serif-accent text-gradient">meaningful together.</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-md text-ink-600">Partnerships, listings, or just a hello. We'd love to hear from you.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary">
              Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/vendors" className="btn-secondary">
              For vendors
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactLine({ icon: I, label, value, href }) {
  const placeholder = isPlaceholder(value);
  return (
    <div className="flex items-start gap-4">
      <IconTile>
        <I className="h-4 w-4" aria-hidden="true" />
      </IconTile>
      <div className="min-w-0">
        <p className="text-xs text-ink-400">{label}</p>
        <p className={`mt-0.5 break-words text-sm font-medium ${placeholder ? "text-ember-600" : "text-ink-950"}`}>
          {placeholder ? "Coming before launch" : href ? <a href={href} className="hover:text-iris-700">{value}</a> : value}
        </p>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's" accent="talk." compact>
        <p>Questions about a listing, a correction, or working with us? Send a message.</p>
      </PageHero>
      <div className="container-site grid max-w-6xl gap-8 py-14 lg:grid-cols-[1fr_20rem]">
        <DemoForm
          type="contact"
          submitLabel="Send message"
          successTitle="Message saved"
          successText="Thanks for getting in touch. Messaging isn't connected yet, so for anything urgent please use the details alongside."
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "company", label: "Company" },
            { name: "topic", label: "Topic", type: "select", required: true, options: ["General question", "Correction to a listing", "Vendor plans", "Press", "Something else"] },
            { name: "message", label: "Message", type: "textarea", required: true },
          ]}
        />
        <aside className="space-y-4">
          <div className="card space-y-6 p-6">
            <ContactLine icon={Mail} label="Email" value={SITE.contact.email} href={`mailto:${SITE.contact.email}`} />
            {!isPlaceholder(SITE.contact.phone) && <ContactLine icon={Phone} label="Phone" value={SITE.contact.phone} href={`tel:${SITE.contact.phone.replace(/\s/g, "")}`} />}
            <ContactLine icon={MapPin} label="Principal place of business" value={SITE.contact.address} />
            <ContactLine icon={Building2} label="Business" value={`${SITE.name} · ${SITE.contact.constitution} of ${SITE.contact.proprietor}`} />
            <ContactLine icon={Receipt} label="GSTIN" value={SITE.contact.gstin} />
          </div>
          <Notice tone="warn">Pre-launch: this form isn't connected to email yet. Your message stays in your browser.</Notice>
        </aside>
      </div>
    </>
  );
}
