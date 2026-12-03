import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Bookmark, ChevronDown, Menu, Search, X } from "lucide-react";
import { CATEGORIES, CATEGORY_GROUPS } from "../data/categories";
import { PRODUCTS, productsInCategory } from "../data/products";
import { useStore } from "../lib/store";
import Icon from "./Icon";
import CommandPalette from "./CommandPalette";
import { Logo, ProductMark } from "./ui";

const NAV = [
  { to: "/compare", label: "Compare" },
  { to: "/guides", label: "Guides" },
  { to: "/reviews", label: "Reviews" },
  { to: "/vendors", label: "For vendors" },
  { to: "/about", label: "About" },
];

function MegaMenu({ onNavigate }) {
  const [group, setGroup] = useState(CATEGORY_GROUPS[0].id);
  const cats = CATEGORIES.filter((c) => c.group === group);
  const featured = PRODUCTS.filter((p) => cats.some((c) => p.categories.includes(c.slug))).slice(0, 4);
  return (
    <div className="grid lg:grid-cols-[14rem_1fr_17rem]">
      <ul className="border-r border-ink-150 p-3">
        {CATEGORY_GROUPS.map((g) => (
          <li key={g.id}>
            <button
              type="button"
              onMouseEnter={() => setGroup(g.id)}
              onFocus={() => setGroup(g.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${group === g.id ? "bg-ink-100 text-ink-950" : "text-ink-500 hover:text-ink-950"}`}
            >
              {g.name}
              <ArrowRight className={`h-3.5 w-3.5 transition-opacity ${group === g.id ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <div className="p-5">
        <p className="mb-1 text-xs text-ink-400">{CATEGORY_GROUPS.find((g) => g.id === group).blurb}</p>
        <ul className="mt-3 grid gap-1 sm:grid-cols-2">
          {cats.map((c) => (
            <li key={c.slug}>
              <Link to={`/categories/${c.slug}`} onClick={onNavigate} className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-ink-50">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-150 bg-white text-iris-600 transition-colors group-hover:border-iris-200">
                  <Icon name={c.icon} className="h-4 w-4" />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-sm font-medium text-ink-950">
                    {c.name}
                    <span className="text-[11px] text-ink-400">{productsInCategory(c.slug).length}</span>
                  </span>
                  <span className="mt-0.5 line-clamp-1 block text-xs text-ink-400">{c.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-l border-ink-150 bg-white p-5">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-400">Popular here</p>
        <ul className="space-y-1">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link to={`/software/${p.slug}`} onClick={onNavigate} className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink-50">
                <ProductMark product={p} size="xs" />
                <span className="truncate text-sm text-ink-700">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/categories" onClick={onNavigate} className="link mt-4 inline-flex items-center gap-1 text-xs">
          All {CATEGORIES.length} categories <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const { saved, compare } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement?.tagName)) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onClick = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const navClass = ({ isActive }) =>
    `relative whitespace-nowrap rounded-full px-3 py-2 text-sm xl:px-3.5 transition-colors ${isActive ? "bg-ink-100 text-ink-950" : "text-ink-600 hover:text-ink-950"}`;

  return (
    <>
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-ink-150 bg-canvas/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
        <div ref={menuRef} className="relative">
          <div className="container-site relative flex h-[68px] items-center gap-4">
            <Link to="/" aria-label="TripCore Technologies home" className="shrink-0">
              <Logo />
            </Link>

            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-ink-150 bg-white p-1 backdrop-blur lg:flex" aria-label="Main">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm xl:px-3.5 transition-colors ${menuOpen ? "bg-ink-100 text-ink-950" : "text-ink-600 hover:text-ink-950"}`}
              >
                Software
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} className={navClass}>
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden h-10 items-center gap-2 rounded-full border border-ink-150 bg-white pl-3.5 pr-2 text-sm text-ink-500 transition hover:border-ink-300 hover:text-ink-700 md:flex lg:hidden"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="pr-3">Search</span>
                <kbd className="rounded-md border border-ink-150 bg-white px-1.5 py-0.5 text-[10px] font-medium text-ink-500">⌘K</kbd>
              </button>
              <button type="button" onClick={() => setPaletteOpen(true)} className="btn-ghost h-10 w-10 p-0 md:hidden lg:inline-flex" aria-label="Search (⌘K)" title="Search (⌘K)">
                <Search className="h-5 w-5" aria-hidden="true" />
              </button>
              <Link to="/saved" className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-600 lg:hidden xl:inline-flex transition hover:bg-ink-50 hover:text-ink-950" aria-label={`Shortlist, ${saved.length} saved`}>
                <Bookmark className="h-[18px] w-[18px]" aria-hidden="true" />
                {saved.length > 0 && (
                  <span className="absolute right-0.5 top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-iris-600 px-1 text-[10px] font-semibold text-white">{saved.length}</span>
                )}
              </Link>
              <Link to="/vendors/claim-listing" className="btn-primary hidden py-2 sm:inline-flex">
                List your product
              </Link>
              <button type="button" className="btn-ghost h-10 w-10 p-0 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu" aria-expanded={mobileOpen}>
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="absolute inset-x-0 top-full hidden px-4 lg:block">
              <div className="gradient-border mx-auto max-w-5xl animate-fade-up overflow-hidden rounded-3xl shadow-float">
                <MegaMenu onNavigate={() => setMenuOpen(false)} />
                <div className="flex items-center justify-between border-t border-ink-150 px-5 py-3 text-xs text-ink-500">
                  <div className="flex gap-4">
                    {[
                      ["/software/trending", "Trending"],
                      ["/software/new", "Recently added"],
                      ["/software/free", "Free software"],
                      ["/industries", "By industry"],
                      ["/alternatives", "Alternatives"],
                    ].map(([to, l]) => (
                      <Link key={to} to={to} onClick={() => setMenuOpen(false)} className="transition hover:text-ink-950">
                        {l}
                      </Link>
                    ))}
                  </div>
                  <Link to="/software" onClick={() => setMenuOpen(false)} className="link inline-flex items-center gap-1">
                    Browse all {PRODUCTS.length} products <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink-950/25 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm animate-fade-up flex-col overflow-y-auto border-l border-ink-150 bg-white">
            <div className="flex h-[68px] items-center justify-between border-b border-ink-150 px-4">
              <Logo />
              <button type="button" className="btn-ghost h-10 w-10 p-0" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-6 p-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPaletteOpen(true);
                }}
                className="input flex items-center gap-2 text-left text-ink-400"
              >
                <Search className="h-4 w-4" aria-hidden="true" /> Search software
              </button>
              <ul className="space-y-0.5">
                {[
                  ["/software", "All software"],
                  ["/categories", "Categories"],
                  ["/industries", "Industries"],
                  ...NAV.map((n) => [n.to, n.label]),
                  ["/saved", `Shortlist${saved.length ? ` · ${saved.length}` : ""}`],
                  ["/compare", `Comparison${compare.length ? ` · ${compare.length}` : ""}`],
                  ["/about", "About"],
                  ["/contact", "Contact"],
                ].map(([to, label]) => (
                  <li key={to + label}>
                    <Link to={to} className="flex items-center justify-between rounded-xl px-3 py-3 text-[15px] text-ink-900 hover:bg-ink-50">
                      {label}
                      <ArrowRight className="h-4 w-4 text-ink-300" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/vendors/claim-listing" className="btn-primary w-full">
                List your product
              </Link>
            </div>
          </div>
        </div>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
