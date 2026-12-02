import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CornerDownLeft, FileText, Search } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { CATEGORIES } from "../data/categories";
import { INDUSTRIES } from "../data/industries";
import { GUIDES } from "../data/guides";
import { ProductMark } from "./ui";
import Icon from "./Icon";

const PAGES = [
  ["/software", "All software"],
  ["/compare", "Compare products"],
  ["/saved", "Your shortlist"],
  ["/vendors", "For vendors"],
  ["/vendors/pricing", "Vendor plans"],
  ["/about", "About TripCore"],
  ["/contact", "Contact"],
];

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    const m = (s) => !t || s.toLowerCase().includes(t);
    const products = PRODUCTS.filter((p) => m(`${p.name} ${p.vendor} ${p.tagline}`))
      .slice(0, t ? 7 : 5)
      .map((p) => ({ kind: "Software", to: `/software/${p.slug}`, label: p.name, sub: p.vendor, product: p }));
    const cats = CATEGORIES.filter((c) => m(c.name))
      .slice(0, t ? 5 : 4)
      .map((c) => ({ kind: "Categories", to: `/categories/${c.slug}`, label: c.name, sub: "Category", icon: c.icon }));
    const inds = t ? INDUSTRIES.filter((i) => m(i.name)).slice(0, 3).map((i) => ({ kind: "Industries", to: `/industries/${i.slug}`, label: i.name, sub: "Industry", icon: i.icon })) : [];
    const guides = t ? GUIDES.filter((g) => m(g.title)).slice(0, 3).map((g) => ({ kind: "Guides", to: `/guides/${g.slug}`, label: g.title, sub: g.kind, file: true })) : [];
    const pages = PAGES.filter(([, l]) => m(l))
      .slice(0, t ? 4 : 3)
      .map(([to, label]) => ({ kind: "Pages", to, label, sub: "Page" }));
    const all = [...products, ...cats, ...inds, ...guides, ...pages];
    if (t) all.push({ kind: "Search", to: `/software?q=${encodeURIComponent(q.trim())}`, label: `Search all software for “${q.trim()}”`, sub: "" });
    return all;
  }, [q]);

  if (!open) return null;

  const go = (r) => {
    navigate(r.to);
    onClose();
  };

  let lastKind = null;
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-ink-950/25 backdrop-blur-sm" onClick={onClose} />
      <div className="gradient-border relative w-full max-w-xl animate-fade-up overflow-hidden rounded-2xl shadow-float">
        <div className="flex items-center gap-3 border-b border-ink-150 px-4">
          <Search className="h-5 w-5 text-ink-500" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(results.length - 1, a + 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              }
              if (e.key === "Enter" && results[active]) go(results[active]);
            }}
            placeholder="Search software, categories, guides…"
            aria-label="Search"
            className="h-14 flex-1 bg-transparent text-base text-ink-950 placeholder:text-ink-400 focus:outline-none"
          />
          <kbd className="rounded-md border border-ink-150 px-1.5 py-0.5 text-[10px] text-ink-500">ESC</kbd>
        </div>
        <ul className="max-h-[55vh] overflow-y-auto p-2" role="listbox">
          {results.map((r, i) => {
            const header = r.kind !== lastKind;
            lastKind = r.kind;
            return (
              <li key={r.kind + r.to}>
                {header && <p className="px-3 pb-1.5 pt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-400">{r.kind}</p>}
                <button
                  type="button"
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${i === active ? "bg-ink-100" : ""}`}
                >
                  {r.product ? (
                    <ProductMark product={r.product} size="xs" />
                  ) : r.icon ? (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink-100 text-iris-600">
                      <Icon name={r.icon} className="h-4 w-4" />
                    </span>
                  ) : r.file ? (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink-100 text-ink-600">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink-100 text-ink-600">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-ink-950">{r.label}</span>
                    {r.sub && <span className="block truncate text-xs text-ink-400">{r.sub}</span>}
                  </span>
                  {i === active && <CornerDownLeft className="h-4 w-4 text-ink-400" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-ink-400">No matches</li>}
        </ul>
      </div>
    </div>
  );
}
