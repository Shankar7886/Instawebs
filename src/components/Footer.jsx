import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SITE } from "../data/site";
import { useStore } from "../lib/store";
import { Logo } from "./ui";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      ["/software", "All software"],
      ["/categories", "Categories"],
      ["/industries", "Industries"],
      ["/software/trending", "Trending"],
      ["/software/new", "Recently added"],
      ["/software/free", "Free software"],
    ],
  },
  {
    title: "Decide",
    links: [
      ["/compare", "Compare products"],
      ["/alternatives", "Alternatives"],
      ["/reviews", "Reviews"],
      ["/guides", "Buying guides"],
      ["/saved", "Your shortlist"],
    ],
  },
  {
    title: "Vendors",
    links: [
      ["/vendors", "Why list with us"],
      ["/vendors/pricing", "Plans"],
      ["/vendors/claim-listing", "Claim a listing"],
      ["/vendors/register", "Register interest"],
      ["/vendors/resources", "Resources"],
      ["/vendors/success-stories", "Success stories"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About"],
      ["/contact", "Contact"],
      ["/review-guidelines", "Review guidelines"],
      ["/privacy", "Privacy"],
      ["/terms", "Terms"],
      ["/refund-policy", "Refund policy"],
    ],
  },
];

function Newsletter() {
  const { addSubmission } = useStore();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  if (done)
    return (
      <p className="flex items-start gap-2 rounded-2xl border border-mint-100 bg-mint-50 p-4 text-sm text-mint-700">
        <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Saved in this browser. The newsletter starts at launch, and we'll ask you to confirm then.
      </p>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        addSubmission("newsletter", { email });
        setDone(true);
      }}
      className="flex rounded-full border border-ink-150 bg-white p-1 shadow-soft focus-within:border-iris-300 focus-within:ring-4 focus-within:ring-iris-100"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ink-950 placeholder:text-ink-400 focus:outline-none"
      />
      <button type="submit" className="btn-primary px-4 py-2">
        Subscribe <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-ink-150/70 bg-white">
      <div className="bg-dots mask-fade-b pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-site relative grid gap-12 pb-10 pt-16 lg:grid-cols-[1.2fr_2fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-6 text-ink-500">{SITE.description}</p>
          <div className="mt-8">
            <p className="text-sm font-semibold text-ink-950">The shortlist, monthly</p>
            <p className="mb-4 mt-1 text-sm text-ink-500">New guides and notable products. Starts at launch.</p>
            <Newsletter />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">{col.title}</p>
              <ul className="space-y-2.5 text-sm">
                {col.links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="text-ink-600 transition hover:text-ink-950">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-site relative select-none" aria-hidden="true">
        <p
          className="-mb-[0.18em] text-center text-[19vw] font-semibold leading-none tracking-[-0.06em] text-transparent lg:text-[15rem]"
          style={{ WebkitTextStroke: "1px rgba(26,33,36,.08)", backgroundImage: "linear-gradient(180deg, rgba(15,118,110,.10), transparent 80%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}
        >
          TRIPCORE
        </p>
      </div>

      <div className="relative border-t border-ink-150/70 bg-canvas">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <p>
              Proprietor: {SITE.contact.proprietor} · GSTIN {SITE.contact.gstin} · {SITE.contact.address}
            </p>
          </div>
          <p>Independent directory. No vendor has paid for a listing. Logos are trademarks of their owners.</p>
        </div>
      </div>
    </footer>
  );
}
