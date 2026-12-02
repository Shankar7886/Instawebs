import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Clock, Eye, Mail, MapPin, MessageSquareDashed, Phone, Scale, ShieldCheck } from "lucide-react";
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
      <header className="noise relative overflow-hidden border-b border-ink-150/70">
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

export function About() {
  const values = [
    ["Independent", "Our editors decide what appears and in what order. Payment never changes a position, rating or review."],
    ["Honest", "We show “no reviews yet” and “not verified” wherever that's the truth."],
    ["Useful", "Every page should help you decide faster, with less noise and fewer sales calls."],
  ];
  return (
    <>
      <PageHero eyebrow="About TripCore" title="An honest place to shortlist" accent="business software.">
        <p>{SITE.name} helps businesses of every size find the software they need, compare it fairly and decide with confidence.</p>
      </PageHero>

      <section className="container-site py-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-150 bg-ink-150 shadow-card md:grid-cols-5">
          {[
            [STATS.products, "Products profiled"],
            [STATS.vendors, "Vendors"],
            [STATS.categories, "Categories"],
            [INDUSTRIES.length, "Industries"],
            [0, "Paid rankings"],
          ].map(([n, l]) => (
            <div key={l} className="bg-white px-6 py-7">
              <dd className="text-4xl font-semibold tracking-tight text-ink-950">
                <Counter to={n} />
              </dd>
              <dt className="mt-1 text-sm text-ink-500">{l}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-site grid gap-12 pb-16 lg:grid-cols-[1fr_22rem]">
        <div className="prose-site">
          <h2 className="!mt-0">Why we exist</h2>
          <p>
            Choosing software takes too long and goes wrong too often. Vendor websites call every product the best, review sites mix paid placement with ranking, and teams end up in demos for tools that were never a fit. We want to make the first stage of buying, getting from a vague need to a confident shortlist, faster and fairer.
          </p>
          <h2>How the directory works</h2>
          <ul>
            <li>
              <strong>Profiles</strong> describe what each product does, who it's for, how it's priced and where it runs.
            </li>
            <li>
              <strong>Filters and comparisons</strong> narrow {STATS.categories} categories and {INDUSTRIES.length} industries down to the few products that fit.
            </li>
            <li>
              <strong>Your shortlist</strong> lives in your browser, with no account needed.
            </li>
            <li>
              <strong>Reviews</strong> will come only from verified users, under published guidelines.
            </li>
          </ul>
          <h2 id="launch-status" className="scroll-mt-28">
            Launch status
          </h2>
          <p>This site is a pre-launch preview. In practice:</p>
          <ul>
            <li>Product facts such as pricing, plans and platforms come from each vendor's public information. They haven't been verified with vendors yet.</li>
            <li>No reviews have been collected, so no ratings are shown.</li>
            <li>Forms are stored in your browser only and aren't sent to us.</li>
            <li>There are no accounts, and nothing can be bought.</li>
          </ul>
        </div>
        <aside className="space-y-4">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="spotlight card p-6">
              <p className="relative font-serif text-3xl italic text-iris-600">{t}</p>
              <p className="relative mt-2 text-sm leading-6 text-ink-500">{d}</p>
            </Reveal>
          ))}
          <Link to="/contact" className="btn-primary w-full">
            Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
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
