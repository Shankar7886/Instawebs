import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Briefcase, Clock, Eye, Handshake, HeartHandshake, Mail, MapPin, MessageSquareDashed, Phone, Scale, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";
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
import { ConnectionArt, TiltCard } from "../components/AboutArt";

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

const GUIDE_GRADIENTS = ["from-iris-200 via-[#f5c4ff] to-aqua-200", "from-aqua-200 via-iris-100 to-ember-100", "from-ember-100 via-[#ffd6e8] to-iris-200", "from-mint-100 via-aqua-100 to-iris-200"];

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
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${kind === k ? "bg-ink-950 text-white shadow-card" : "border border-ink-150 bg-white text-ink-600 hover:border-ink-300"}`}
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
        <Link to={`/guides/${next.slug}`} className="group mt-6 flex items-center justify-between gap-4 rounded-3xl bg-ink-950 p-7 text-white shadow-float transition hover:-translate-y-0.5">
          <span>
            <span className="block text-xs uppercase tracking-[0.18em] text-ink-400">Next guide</span>
            <span className="mt-1 block text-lg font-semibold">{next.title}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

const WHY_US = [
  { icon: Briefcase, title: "Professional and dedicated approach" },
  { icon: HeartHandshake, title: "Customer-focused services" },
  { icon: ShieldCheck, title: "Transparency and reliability" },
  { icon: TrendingUp, title: "Innovation and continuous growth" },
  { icon: Handshake, title: "Long-term business relationships" },
];

export function About() {
  return (
    <>
      {/* Hero */}
      <section className="noise relative -mt-[68px] overflow-hidden border-b border-ink-150/70 pt-[68px]">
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
              <Link to="/software" className="btn-secondary">
                Explore software
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <ConnectionArt />
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="container-site grid gap-5 py-16 sm:py-24 md:grid-cols-2">
        <Reveal>
          <TiltCard className="group relative h-full overflow-hidden rounded-[2rem] bg-ink-950 p-8 text-white shadow-float sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-aurora rounded-full bg-iris-500/50 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-28 left-10 h-64 w-64 animate-aurora rounded-full bg-aqua-500/30 blur-3xl [animation-delay:-6s]" aria-hidden="true" />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07] invert" aria-hidden="true" />
            <LogoMark light className="absolute bottom-8 right-8 h-24 w-24 opacity-[0.08] transition-transform duration-[1.2s] group-hover:rotate-90" />
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="relative mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-iris-200">Our vision</p>
            <p className="relative mt-4 max-w-md text-2xl font-medium leading-snug tracking-tight sm:text-[1.8rem]">
              To build a trusted and innovative company focused on <span className="serif-accent text-aqua-300">growth, customer satisfaction,</span> and long-term relationships.
            </p>
          </TiltCard>
        </Reveal>
        <Reveal delay={90}>
          <TiltCard className="group relative h-full overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-iris-100 via-[#f7e8ff] to-aqua-100 p-8 shadow-card sm:p-10">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <svg viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-iris-300/60 transition-transform duration-[1.2s] group-hover:scale-110" aria-hidden="true">
              {[90, 66, 42, 18].map((r) => (
                <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />
              ))}
              <circle cx="100" cy="100" r="6" fill="currentColor" />
            </svg>
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-iris-600 shadow-soft">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="relative mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-iris-600">Our mission</p>
            <p className="relative mt-4 max-w-md text-2xl font-medium leading-snug tracking-tight text-ink-950 sm:text-[1.8rem]">
              To create value through <span className="serif-accent text-gradient">quality services, smart solutions,</span> and strong partnerships.
            </p>
          </TiltCard>
        </Reveal>
      </section>

      {/* Why choose us */}
      <section className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] animate-aurora rounded-full bg-iris-600/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] animate-aurora rounded-full bg-aqua-500/20 blur-3xl [animation-delay:-8s]" aria-hidden="true" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06] invert" aria-hidden="true" />
        <div className="container-site relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-iris-300">Why choose us</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
              Built on trust,
              <br />
              <span className="serif-accent bg-gradient-to-r from-iris-300 to-aqua-300 bg-clip-text text-transparent">made for the long run.</span>
            </h2>
            <p className="mt-5 max-w-sm leading-7 text-ink-300">Five promises that shape how we work with every customer and partner.</p>
          </div>
          <ol className="border-t border-white/10">
            {WHY_US.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 80}>
                <div className="group relative flex items-center gap-5 overflow-hidden border-b border-white/10 py-6 sm:gap-8 sm:py-8">
                  <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-iris-500/20 via-iris-500/5 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden="true" />
                  <span className="relative w-10 shrink-0 font-serif text-3xl italic text-ink-500 transition-colors group-hover:text-iris-300 sm:w-14 sm:text-4xl">0{i + 1}</span>
                  <span className="relative flex-1 text-xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl">{w.title}</span>
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-ink-300 ring-1 ring-white/10 transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-gradient-to-br group-hover:from-iris-500 group-hover:to-aqua-500 group-hover:text-white">
                    <w.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What we're building */}
      <section className="container-site py-20 sm:py-24">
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

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Independent", "Our editors decide what appears and in what order. Payment never changes a position, rating or review."],
            ["Honest", "We show “no reviews yet” and “not verified” wherever that's the truth."],
            ["Useful", "Every page should help you decide faster, with less noise and fewer sales calls."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="spotlight card card-hover p-7">
              <p className="relative font-serif text-4xl italic text-iris-600">{t}</p>
              <p className="relative mt-3 text-sm leading-6 text-ink-500">{d}</p>
            </Reveal>
          ))}
        </div>

        <div id="launch-status" className="mt-6 scroll-mt-28">
          <Notice tone="warn">
            <strong>Launch status:</strong> this site is a pre-launch preview. Product facts come from each vendor's public information and haven't been verified with vendors yet. No reviews have been collected, forms stay in your browser, and nothing can be bought.
          </Notice>
        </div>
      </section>

      {/* CTA */}
      <section className="container-site pb-24">
        <div className="noise relative overflow-hidden rounded-[2.5rem] bg-ink-950 px-8 py-14 text-center text-white shadow-float sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 animate-aurora rounded-full bg-gradient-to-r from-iris-500/50 to-aqua-500/40 blur-3xl" aria-hidden="true" />
          <LogoMark light className="relative mx-auto h-12 w-12 animate-float" />
          <h2 className="relative mx-auto mt-7 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Let's build something <span className="serif-accent bg-gradient-to-r from-iris-300 to-aqua-300 bg-clip-text text-transparent">meaningful together.</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-md text-ink-300">Partnerships, listings, or just a hello. We'd love to hear from you.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn bg-white text-ink-950 hover:bg-ink-100">
              Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/vendors" className="btn border border-white/20 text-white hover:bg-white/10">
              For vendors
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactLine({ icon: I, label, value }) {
  const placeholder = isPlaceholder(value);
  return (
    <div className="flex items-start gap-4">
      <IconTile>
        <I className="h-4 w-4" aria-hidden="true" />
      </IconTile>
      <div className="min-w-0">
        <p className="text-xs text-ink-400">{label}</p>
        <p className={`mt-0.5 break-words text-sm font-medium ${placeholder ? "text-ember-600" : "text-ink-950"}`}>{placeholder ? "Coming before launch" : value}</p>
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
            <ContactLine icon={Mail} label="Email" value={SITE.contact.email} />
            <ContactLine icon={Phone} label="Phone" value={SITE.contact.phone} />
            <ContactLine icon={MapPin} label="Registered office" value={SITE.contact.address} />
          </div>
          <Notice tone="warn">Pre-launch: this form isn't connected to email yet. Your message stays in your browser.</Notice>
        </aside>
      </div>
    </>
  );
}
