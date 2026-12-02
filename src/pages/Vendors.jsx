import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BadgeCheck, Ban, BarChart3, BookOpen, Check, Inbox, Megaphone, MessageSquareReply, Minus, PenLine, Trophy } from "lucide-react";
import { Aurora, EmptyState, Faq, IconTile, Notice, PageHero, ProductMark, Reveal, SectionHeader } from "../components/ui";
import DemoForm from "../components/DemoForm";
import { PLANS, PLAN_FEATURES, NOT_FOR_SALE, PRICING_FAQ } from "../data/plans";
import { PRODUCTS, STATS } from "../data/products";
import { CATEGORIES } from "../data/categories";
import { VENDOR_RESOURCES } from "../data/guides";

const VENDOR_NAV = [
  ["/vendors", "Overview"],
  ["/vendors/pricing", "Plans"],
  ["/vendors/claim-listing", "Claim a listing"],
  ["/vendors/register", "Register interest"],
  ["/vendors/resources", "Resources"],
  ["/vendors/success-stories", "Success stories"],
];

function VendorTabs({ active }) {
  return (
    <div className="sticky top-[68px] z-20 border-b border-ink-150/70 bg-canvas/85 backdrop-blur-xl">
      <div className="container-site no-scrollbar flex gap-1 overflow-x-auto py-2">
        {VENDOR_NAV.map(([to, label]) => (
          <Link key={to} to={to} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition ${to === active ? "bg-ink-950 text-white" : "text-ink-500 hover:bg-white hover:text-ink-950"}`}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ProfileMock() {
  const p = PRODUCTS.find((x) => x.slug === "notion");
  return (
    <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms]">
      <div className="card overflow-hidden shadow-float">
        <div className="flex items-center gap-4 border-b border-ink-100 p-5">
          <ProductMark product={p} size="lg" />
          <div>
            <p className="flex items-center gap-1.5 font-semibold text-ink-950">
              {p.name} <BadgeCheck className="h-4 w-4 text-iris-600" aria-label="Verified" />
            </p>
            <p className="text-sm text-ink-500">Verified by {p.vendor}</p>
          </div>
        </div>
        <div className="space-y-3 p-5">
          {["Pricing updated", "Screenshots added", "Replied to 3 reviews"].map((t, i) => (
            <div key={t} className="flex animate-fade-up items-center gap-3 rounded-xl bg-ink-50 px-3 py-2.5 text-sm text-ink-700" style={{ animationDelay: `${300 + i * 150}ms` }}>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-mint-50 ring-1 ring-mint-100">
                <Check className="h-3 w-3 text-mint-600" strokeWidth={3} aria-hidden="true" />
              </span>
              {t}
            </div>
          ))}
        </div>
      </div>
      <div className="glass absolute -bottom-6 left-3 flex animate-float items-center gap-3 px-4 py-3 sm:-left-6">
        <Inbox className="h-4 w-4 text-iris-600" aria-hidden="true" />
        <p className="text-[13px] font-medium text-ink-800">New demo request</p>
      </div>
    </div>
  );
}

export function Vendors() {
  return (
    <>
      <section className="noise relative -mt-[68px] overflow-hidden border-b border-ink-150/70 pt-[68px]">
        <Aurora />
        <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
        <div className="container-site relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-fade-up">
            <p className="eyebrow mb-5">For software vendors</p>
            <h1 className="text-4xl font-semibold leading-[1.04] sm:text-6xl">
              Be found by buyers who are <span className="serif-accent text-gradient pr-1">ready to decide.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-500">
              Buyers use TripCore to shortlist software across {STATS.categories} categories. Claim your profile, keep the facts right, and meet them with answers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/vendors/claim-listing" className="btn-glow px-7 py-3.5 text-[15px]">
                Claim your listing <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/vendors/pricing" className="btn-secondary px-7 py-3.5 text-[15px]">
                See plans
              </Link>
            </div>
          </div>
          <ProfileMock />
        </div>
      </section>
      <VendorTabs active="/vendors" />

      <section className="container-site py-24">
        <SectionHeader eyebrow="What you get" title="Tools to present your product" accent="honestly." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: PenLine, title: "Own your profile", text: "Correct facts, describe who you're for and keep pricing current.", plan: "Free" },
            { icon: MessageSquareReply, title: "Answer reviewers", text: "Respond publicly to reviews and show how you support customers.", plan: "Free" },
            { icon: BadgeCheck, title: "Invite reviews", text: "Send customers a link to leave a verified review.", plan: "Growth" },
            { icon: Inbox, title: "Receive buyer requests", text: "Buyers request demos or ask questions right from your profile.", plan: "Growth" },
            { icon: BarChart3, title: "Profile insights", text: "Views, saves and the products you're compared with most.", plan: "Growth" },
            { icon: Megaphone, title: "Sponsored placements", text: "Clearly labelled sponsored slots in your category.", plan: "Enterprise" },
          ].map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 70} className="spotlight card card-hover p-7">
              <div className="relative flex items-start justify-between">
                <IconTile>
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </IconTile>
                <span className={`chip ${f.plan === "Free" ? "bg-mint-50 text-mint-700 ring-1 ring-mint-100" : "bg-ink-100 text-ink-600"}`}>{f.plan}</span>
              </div>
              <h3 className="relative mt-6 text-lg font-semibold">{f.title}</h3>
              <p className="relative mt-2 text-sm leading-6 text-ink-500">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-24 text-white">
        <Aurora intensity={0.5} />
        <div className="container-site relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="eyebrow mb-4 text-iris-300">Our promise to buyers</p>
            <h2 className="text-3xl font-semibold text-white sm:text-[2.6rem]">
              What no plan will <span className="serif-accent text-iris-200">ever buy.</span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-300">The directory only works if buyers trust it. These rules apply to every vendor, on every plan.</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {NOT_FOR_SALE.map((n, i) => (
              <Reveal key={n.title} delay={i * 70} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                <Ban className="h-5 w-5 text-rose-400" aria-hidden="true" />
                <p className="mt-4 font-semibold text-white">{n.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-ink-300">{n.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-24">
        <SectionHeader center eyebrow="Getting started" title="Three steps to a" accent="verified listing." />
        <ol className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-iris-200 via-aqua-300 to-iris-200 md:block" aria-hidden="true" />
          {[
            ["Find your product", "Search the directory. Not listed yet? Tell us and we'll add a profile."],
            ["Verify you work there", "Claim with an email address at your company's domain."],
            ["Review and publish", "Check every fact. Our editors confirm changes before they go live."],
          ].map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 120} className="relative text-center">
              <span className="relative mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-lg font-semibold text-ink-950 shadow-lift ring-1 ring-ink-150">{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{t}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-ink-500">{d}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Link to="/vendors/claim-listing" className="btn-primary px-7 py-3.5">
            Claim your listing <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

export function VendorPricing() {
  return (
    <>
      <PageHero eyebrow="Plans for vendors" title="Simple plans." accent="A free listing, always.">
        <p>Prices for paid plans will be published before launch. Nothing can be bought yet.</p>
      </PageHero>
      <VendorTabs active="/vendors/pricing" />

      <section className="container-site py-16">
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 90}
              className={`relative flex flex-col overflow-hidden rounded-3xl p-8 ${p.highlight ? "bg-ink-950 text-white shadow-float lg:-my-4 lg:py-12" : "card"}`}
            >
              {p.highlight && (
                <>
                  <Aurora intensity={0.6} />
                  <span className="chip absolute right-6 top-6 bg-white/15 text-white backdrop-blur">Most requested</span>
                </>
              )}
              <div className="relative flex flex-1 flex-col">
                <h2 className={`text-xl font-semibold ${p.highlight ? "text-white" : ""}`}>{p.name}</h2>
                <p className={`mt-2 text-sm ${p.highlight ? "text-ink-300" : "text-ink-500"}`}>{p.summary}</p>
                <p className={`mt-8 text-4xl font-semibold tracking-tight ${p.highlight ? "text-white" : "text-ink-950"}`}>{p.price}</p>
                <p className={`mt-1 text-xs ${p.highlight ? "text-ink-400" : "text-ink-400"}`}>{p.priceNote}</p>
                <div className={`my-7 h-px ${p.highlight ? "bg-white/10" : "bg-ink-150"}`} />
                <ul className="flex-1 space-y-3 text-sm">
                  {PLAN_FEATURES.filter((f) => f.plans.includes(p.id)).map((f) => (
                    <li key={f.name} className="flex gap-3">
                      <span className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${p.highlight ? "bg-white/15" : "bg-mint-50 ring-1 ring-mint-100"}`}>
                        <Check className={`h-2.5 w-2.5 ${p.highlight ? "text-white" : "text-mint-600"}`} strokeWidth={3.5} aria-hidden="true" />
                      </span>
                      <span className={p.highlight ? "text-ink-200" : "text-ink-700"}>{f.name}</span>
                    </li>
                  ))}
                </ul>
                <Link to={p.to} className={`mt-9 ${p.highlight ? "btn bg-white text-ink-950 hover:bg-ink-100" : "btn-secondary"}`}>
                  {p.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site pb-16">
        <h2 className="mb-6 text-2xl font-semibold">Compare plans</h2>
        <div className="card overflow-x-auto p-0">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-ink-150">
                <th scope="col" className="px-6 py-4 text-left font-medium text-ink-500">
                  Feature
                </th>
                {PLANS.map((p) => (
                  <th key={p.id} scope="col" className={`w-36 px-6 py-4 text-center font-semibold ${p.highlight ? "bg-iris-50/60 text-iris-700" : "text-ink-950"}`}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PLAN_FEATURES.map((f) => (
                <tr key={f.name} className="border-b border-ink-100 last:border-0 transition-colors hover:bg-ink-50/60">
                  <th scope="row" className="px-6 py-4 text-left font-normal text-ink-800">
                    {f.name}
                    {f.detail && <span className="block text-xs text-ink-400">{f.detail}</span>}
                  </th>
                  {PLANS.map((p) => (
                    <td key={p.id} className={`px-6 py-4 text-center ${p.highlight ? "bg-iris-50/40" : ""}`}>
                      {f.plans.includes(p.id) ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-mint-50 ring-1 ring-mint-100">
                          <Check className="h-3.5 w-3.5 text-mint-600" strokeWidth={3} aria-label="Included" />
                        </span>
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-ink-300" aria-label="Not included" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="not-for-sale" className="scroll-mt-32 border-y border-ink-150/70 bg-white py-16">
        <div className="container-site">
          <h2 className="mb-6 text-2xl font-semibold">
            What no plan <span className="serif-accent text-iris-600">will buy</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NOT_FOR_SALE.map((n, i) => (
              <Reveal key={n.title} delay={i * 60} className="card p-6">
                <Ban className="h-5 w-5 text-rose-500" aria-hidden="true" />
                <p className="mt-4 font-semibold text-ink-950">{n.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-ink-500">{n.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="text-3xl font-semibold">
            Pricing <span className="serif-accent text-iris-600">questions.</span>
          </h2>
          <p className="mt-3 text-ink-500">
            Anything else?{" "}
            <Link to="/contact" className="link">
              Contact us
            </Link>
            .
          </p>
        </div>
        <Faq items={PRICING_FAQ} />
      </section>
    </>
  );
}

function FormLayout({ eyebrow, title, accent, intro, active, children, aside }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} accent={accent} compact>
        <p>{intro}</p>
      </PageHero>
      <VendorTabs active={active} />
      <div className="container-site grid max-w-6xl gap-8 py-14 lg:grid-cols-[1fr_19rem]">
        {children}
        <aside className="space-y-4">{aside}</aside>
      </div>
    </>
  );
}

export function VendorRegister() {
  const [params] = useSearchParams();
  return (
    <FormLayout
      eyebrow="Register interest"
      title="Hear first when"
      accent="plans launch."
      intro="Tell us about your company and the plan you're interested in. Early registrants hear from us before prices go live."
      active="/vendors/register"
      aside={
        <>
          <div className="card p-6">
            <p className="font-semibold text-ink-950">Why register early</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-600">
              {["First to see final pricing", "Help shape vendor features", "Priority listing verification"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <Notice>Registering doesn't commit you to anything.</Notice>
        </>
      }
    >
      <DemoForm
        type="vendor-interest"
        initial={{ plan: params.get("plan") ?? "" }}
        submitLabel="Register interest"
        successTitle="You're on the list"
        successText="Thanks for registering. When vendor plans launch, we'll be in touch about the plan you picked."
        fields={[
          { name: "name", label: "Your name", required: true },
          { name: "email", label: "Work email", type: "email", required: true, hint: "Use your company domain." },
          { name: "company", label: "Company", required: true },
          { name: "website", label: "Company website", type: "url", placeholder: "https://" },
          { name: "plan", label: "Plan of interest", type: "select", required: true, options: [{ value: "listing", label: "Listing (free)" }, { value: "growth", label: "Growth" }, { value: "enterprise", label: "Enterprise" }, { value: "unsure", label: "Not sure yet" }] },
          { name: "products", label: "Number of products", type: "select", options: ["1", "2–5", "6+"] },
          { name: "notes", label: "Anything else we should know?", type: "textarea" },
          { name: "consent", label: "I agree to be contacted about TripCore vendor plans.", type: "checkbox", required: true },
        ]}
      />
    </FormLayout>
  );
}

export function ClaimListing() {
  const [params] = useSearchParams();
  const options = [...PRODUCTS].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ value: p.slug, label: `${p.name} (${p.vendor})` }));
  const selected = PRODUCTS.find((p) => p.slug === params.get("product"));
  return (
    <FormLayout
      eyebrow="Claim a listing"
      title="Claim your"
      accent="product's profile."
      intro="Claiming is free. Once verified, you can correct facts and respond to reviews."
      active="/vendors/claim-listing"
      aside={
        <>
          {selected && (
            <div className="card flex items-center gap-4 p-5">
              <ProductMark product={selected} />
              <div>
                <p className="text-xs text-ink-400">Claiming</p>
                <p className="font-semibold text-ink-950">{selected.name}</p>
              </div>
            </div>
          )}
          <div className="card p-6">
            <p className="font-semibold text-ink-950">What happens next</p>
            <ol className="mt-4 space-y-4">
              {["We email a link to your work address.", "An editor confirms your role.", "You get access to edit the profile."].map((t, i) => (
                <li key={t} className="flex gap-3 text-sm text-ink-600">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-950 text-[11px] font-semibold text-white">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <Notice>Claiming is always free and doesn't change where your product appears.</Notice>
        </>
      }
    >
      <DemoForm
        type="listing-claim"
        initial={{ product: params.get("product") ?? "" }}
        submitLabel="Prepare claim"
        successTitle="Claim prepared"
        successText="When verification opens, we'll email a confirmation link to the address you gave. An editor confirms each claim before you can edit."
        fields={[
          { name: "product", label: "Product", type: "select", required: true, options: [...options, { value: "not-listed", label: "My product isn't listed" }], full: true },
          { name: "name", label: "Your name", required: true },
          { name: "role", label: "Your role", required: true, placeholder: "e.g. Head of Marketing" },
          { name: "email", label: "Work email", type: "email", required: true, hint: "Must match your company's domain." },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "notes", label: "What would you like to correct first?", type: "textarea" },
          { name: "authority", label: "I confirm I'm authorised to manage this product's listing.", type: "checkbox", required: true },
        ]}
      />
    </FormLayout>
  );
}

export function VendorResources() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Make your profile" accent="work for buyers." compact>
        <p>Practical guidance for vendors preparing a listing.</p>
      </PageHero>
      <VendorTabs active="/vendors/resources" />
      <div className="container-site py-14">
        <div className="grid gap-4 sm:grid-cols-2">
          {VENDOR_RESOURCES.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 80} className="spotlight card card-hover p-7">
              <IconTile>
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </IconTile>
              <h2 className="relative mt-5 text-lg font-semibold">{r.title}</h2>
              <p className="relative mt-2 text-sm leading-6 text-ink-500">{r.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="card mt-10 p-7">
          <h2 className="text-lg font-semibold">Category coverage</h2>
          <p className="mt-1 text-sm text-ink-500">{STATS.categories} categories are open for listings. If yours is missing, mention it when you register interest.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} to={`/categories/${c.slug}`} className="chip bg-ink-100 py-1 text-ink-600 transition hover:bg-iris-50 hover:text-iris-700">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export function SuccessStories() {
  return (
    <>
      <PageHero eyebrow="Success stories" title="Vendor" accent="success stories." compact>
        <p>Stories from vendors using TripCore to reach buyers.</p>
      </PageHero>
      <VendorTabs active="/vendors/success-stories" />
      <div className="container-site py-14">
        <EmptyState
          icon={Trophy}
          title="No stories yet, and we won't invent any"
          action={
            <Link to="/vendors/register" className="btn-primary">
              Register interest <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        >
          We haven't launched, so no vendor has results to share. Once listings are live, we'll publish stories with real numbers and the vendor's permission.
        </EmptyState>
      </div>
    </>
  );
}
