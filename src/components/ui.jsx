import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Info, Plus } from "lucide-react";
import { BRAND_ICONS } from "../data/brandIcons";
import { initials } from "../lib/format";

/* ---------- Brand ---------- */

const FRAME = "100,100 50,100 50,97.56 97.56,97.56 97.56,2.44 2.44,2.44 2.44,50 0,50 0,0 100,0";
const GLYPH =
  "M 72.2 -219.73 L 21.97 -219.73 L 21.97 -200.9 L 36.1 -200.9 L 36.1 -18.83 L 21.97 -18.83 L 21.97 0 L 72.2 0 L 72.2 -18.83 L 58.07 -18.83 L 58.07 -200.9 L 72.2 -200.9 Z";

// The company mark from the project's logo assets (src/assets/logo.svg).
export function LogoMark({ className = "h-8 w-8", light = false }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="-2 -2 104 104" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
          {light ? (
            <>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#b7b9c8" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#0b0c17" />
              <stop offset="0.6" stopColor="#383a4d" />
              <stop offset="1" stopColor="#8d90a3" />
            </>
          )}
        </linearGradient>
      </defs>
      <g fill={`url(#lg${id})`}>
        <polygon points={FRAME} />
        <path transform="translate(49.96 50.83) scale(0.2346) translate(-47.085 109.865)" d={GLYPH} />
      </g>
    </svg>
  );
}

export function Logo({ className = "", light = false }) {
  return (
    <span className={`group inline-flex items-center gap-3 ${className}`}>
      <LogoMark light={light} className="h-8 w-8 transition-transform duration-500 group-hover:rotate-90" />
      <span className="leading-none">
        <span className={`block text-[15px] font-normal tracking-[0.42em] ${light ? "text-white" : "text-ink-950"}`}>TRIPCORE</span>
        <span className={`mt-1 block text-[8.5px] font-medium tracking-[0.5em] ${light ? "text-ink-300" : "text-ink-400"}`}>TECHNOLOGIES</span>
      </span>
    </span>
  );
}

/* ---------- Product logos ---------- */

export function ProductMark({ product, size = "md", className = "" }) {
  const dims = {
    xs: "h-7 w-7 rounded-lg p-1.5 text-[10px]",
    sm: "h-10 w-10 rounded-xl p-2 text-xs",
    md: "h-12 w-12 rounded-[14px] p-2.5 text-sm",
    lg: "h-16 w-16 rounded-2xl p-3.5 text-lg",
    xl: "h-20 w-20 rounded-3xl p-4 text-xl",
  }[size];
  const icon = product.icon && BRAND_ICONS[product.icon];
  if (icon) {
    const hex = icon.hex.toLowerCase();
    // Near-white marks (e.g. yellow) need a dark tile to stay visible.
    const veryLight = ["ffe01b", "f2c811", "ffffff"].includes(hex);
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center shadow-[0_1px_2px_rgba(11,12,23,.06),0_6px_16px_-8px_rgba(11,12,23,.25)] ring-1 ring-ink-900/[0.07] ${veryLight ? "bg-ink-950" : "bg-white"} ${dims} ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" fill={`#${hex}`}>
          <path d={icon.path} />
        </svg>
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center font-semibold tracking-tight text-white shadow-[0_6px_16px_-8px_rgba(11,12,23,.35)] ring-1 ring-ink-900/[0.07] ${dims} ${className}`}
      style={{ background: `linear-gradient(140deg, color-mix(in srgb, ${product.brandColor} 85%, #fff), color-mix(in srgb, ${product.brandColor} 70%, #000))` }}
      aria-hidden="true"
    >
      {initials(product.name)}
    </span>
  );
}

/* ---------- Motion ---------- */

// Fades content in as it enters the viewport. Content that is already in view or
// scrolled past (fast scrolls, anchor jumps) shows at once, so nothing stays hidden.
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const show = () => el.classList.add("is-visible");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show();
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          show();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -4% 0px" }
    );
    io.observe(el);
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        show();
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function Counter({ to, duration = 1400 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    let raf;
    if (!("IntersectionObserver" in window)) {
      setN(to);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / duration);
        setN(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return <span ref={ref}>{n}</span>;
}

// Soft pastel gradient mesh that drifts slowly.
export function Aurora({ className = "", intensity = 1 }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute -left-[8%] -top-[35%] h-[75%] w-[55%] animate-aurora rounded-full bg-iris-300 blur-[110px]" style={{ opacity: 0.45 * intensity }} />
      <div className="absolute -right-[8%] -top-[25%] h-[65%] w-[48%] animate-aurora rounded-full bg-aqua-300 blur-[120px] [animation-delay:-6s]" style={{ opacity: 0.4 * intensity }} />
      <div className="absolute left-[35%] top-[10%] h-[45%] w-[35%] animate-aurora rounded-full bg-[#f5c4ff] blur-[120px] [animation-delay:-12s]" style={{ opacity: 0.4 * intensity }} />
      <div className="absolute bottom-[-20%] left-[10%] h-[40%] w-[40%] animate-aurora rounded-full bg-ember-100 blur-[120px] [animation-delay:-3s]" style={{ opacity: 0.6 * intensity }} />
    </div>
  );
}

/* ---------- Layout pieces ---------- */

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-ink-400">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-ink-300" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className="transition hover:text-ink-950">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink-700" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, accent, children, crumbs, actions, aside, compact = false }) {
  return (
    <section className="noise relative -mt-[68px] overflow-hidden border-b border-ink-150/70 pt-[68px]">
      <Aurora intensity={0.7} />
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <div className={`container-site relative ${compact ? "py-12 sm:py-14" : "py-14 sm:py-20"}`}>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className={aside ? "grid items-end gap-10 lg:grid-cols-[1fr_auto]" : ""}>
          <div className="animate-fade-up">
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-[3.6rem]">
              {title}
              {accent && (
                <>
                  {" "}
                  <span className="serif-accent text-gradient pr-1">{accent}</span>
                </>
              )}
            </h1>
            {children && <div className="mt-5 max-w-2xl text-base leading-7 text-ink-500 sm:text-lg sm:leading-8">{children}</div>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, accent, text, action, center = false }) {
  return (
    <Reveal className={`mb-10 flex flex-col gap-5 sm:mb-12 ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
          {title}
          {accent && (
            <>
              {" "}
              <span className="serif-accent text-iris-600">{accent}</span>
            </>
          )}
        </h2>
        {text && <p className="mt-4 text-base leading-7 text-ink-500 sm:text-lg">{text}</p>}
      </div>
      {action}
    </Reveal>
  );
}

export function Notice({ children, tone = "info", title }) {
  const tones = {
    info: "border-iris-100 bg-iris-50/80 text-ink-700 [&_svg]:text-iris-600",
    warn: "border-ember-100 bg-ember-50 text-ember-700 [&_svg]:text-ember-600",
  };
  return (
    <div className={`flex gap-3 rounded-2xl border p-4 text-sm leading-6 ${tones[tone]}`} role="note">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        {title && <p className="font-semibold text-ink-950">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} className="card group overflow-hidden px-6 py-5 transition-shadow open:shadow-lift [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-ink-950">
            {item.q}
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-150 bg-ink-50 transition-transform duration-300 group-open:rotate-45 group-open:border-iris-200 group-open:bg-iris-50">
              <Plus className="h-3.5 w-3.5 text-ink-600" aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-3 pr-10 text-sm leading-7 text-ink-500">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function EmptyState({ icon: IconCmp, title, children, action }) {
  return (
    <div className="card relative flex flex-col items-center overflow-hidden px-6 py-16 text-center">
      <div className="bg-dots mask-radial pointer-events-none absolute inset-0 opacity-70" />
      {IconCmp && (
        <span className="relative mb-5 inline-flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-2xl border border-iris-300" />
          <span className="gradient-border relative inline-flex h-14 w-14 items-center justify-center rounded-2xl text-iris-600 shadow-card">
            <IconCmp className="h-6 w-6" aria-hidden="true" />
          </span>
        </span>
      )}
      <h3 className="relative text-xl font-semibold">{title}</h3>
      {children && <div className="relative mt-2 max-w-md text-sm leading-6 text-ink-500">{children}</div>}
      {action && <div className="relative mt-7">{action}</div>}
    </div>
  );
}

export function Badge({ children, tone = "ink" }) {
  const tones = {
    ink: "bg-ink-100 text-ink-600",
    iris: "bg-iris-50 text-iris-700 ring-1 ring-inset ring-iris-100",
    mint: "bg-mint-50 text-mint-700 ring-1 ring-inset ring-mint-100",
    ember: "bg-ember-50 text-ember-700 ring-1 ring-inset ring-ember-100",
    aqua: "bg-aqua-50 text-aqua-600 ring-1 ring-inset ring-aqua-100",
  };
  return <span className={`chip ${tones[tone]}`}>{children}</span>;
}

export function IconTile({ children, className = "" }) {
  return (
    <span className={`gradient-border inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-iris-600 shadow-soft ${className}`}>{children}</span>
  );
}
