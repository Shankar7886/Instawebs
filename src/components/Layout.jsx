import { useEffect, useState } from "react";
import { Link, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, GitCompareArrows, X } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import { useStore, MAX_COMPARE } from "../lib/store";
import { productBySlug } from "../data/products";
import { ProductMark } from "./ui";

const BANNER_KEY = "tripcore:banner-dismissed";

function PreLaunchBanner() {
  const [hidden, setHidden] = useState(() => {
    try {
      return window.sessionStorage.getItem(BANNER_KEY) === "1";
    } catch {
      return false;
    }
  });
  if (hidden) return null;
  return (
    <div className="relative z-50 border-b border-ink-150/70 bg-white/70 backdrop-blur">
      <div className="container-site flex items-center justify-center gap-3 py-2 text-xs text-ink-600 sm:text-[13px]">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-500" />
        </span>
        <p className="min-w-0 truncate text-center sm:whitespace-normal">
          <span className="font-medium text-ink-950">Pre-launch preview.</span>
          <span className="hidden sm:inline"> Product facts aren't yet verified with vendors, and forms aren't sent anywhere.</span>
          <Link to="/about#launch-status" className="text-ink-600 underline decoration-ink-300 underline-offset-2 sm:hidden"> Facts not yet verified.</Link>{" "}
          <Link to="/about#launch-status" className="hidden items-center gap-0.5 font-medium text-iris-600 hover:text-iris-800 sm:inline-flex">
            Learn more <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </p>
        <button
          type="button"
          onClick={() => {
            setHidden(true);
            try {
              window.sessionStorage.setItem(BANNER_KEY, "1");
            } catch {
              /* storage unavailable */
            }
          }}
          className="ml-auto rounded-full p-1 text-ink-400 transition hover:bg-ink-100 hover:text-ink-900 sm:ml-0"
          aria-label="Dismiss preview notice"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function CompareTray() {
  const { compare } = useStore();
  const { pathname } = useLocation();
  const show = compare.length > 0 && pathname !== "/compare" && pathname !== "/";
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="tray"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center p-3 sm:p-5"
        >
          <CompareTrayInner />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CompareTrayInner() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const products = compare.map(productBySlug).filter(Boolean);
  const ready = compare.length >= 2;
  return (
      <div className="pointer-events-auto flex w-full max-w-2xl items-center gap-3 rounded-full border border-ink-150 bg-white/90 py-2 pl-2 pr-2 shadow-float backdrop-blur-xl">
        <div className="flex items-center -space-x-2 pl-1">
          <AnimatePresence initial={false}>
          {products.map((p) => (
            <motion.div key={p.slug} layout initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className="group relative rounded-[14px] ring-2 ring-white">
              <ProductMark product={p} size="sm" />
              <button
                type="button"
                onClick={() => toggleCompare(p.slug)}
                className="absolute -right-1 -top-1 hidden h-5 w-5 items-center justify-center rounded-full bg-iris-700 text-white group-hover:flex"
                aria-label={`Remove ${p.name} from comparison`}
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
          </AnimatePresence>
          {Array.from({ length: MAX_COMPARE - products.length }, (_, i) => (
            <span key={i} className="hidden h-10 w-10 rounded-xl border border-dashed border-ink-200 bg-ink-50 ring-2 ring-white sm:inline-block" />
          ))}
        </div>
        <p className="min-w-0 flex-1 truncate pl-1 text-sm text-ink-600">
          <span className="font-semibold text-ink-950">{compare.length}</span> selected
          <span className="hidden text-ink-400 md:inline">{ready ? " · ready to compare" : " · add one more"}</span>
        </p>
        <button type="button" onClick={clearCompare} className="btn-ghost px-3 py-2 text-ink-500">
          Clear
        </button>
        <Link to={`/compare?p=${compare.join(",")}`} className={`btn-glow py-2.5 ${ready ? "" : "pointer-events-none opacity-40"}`} aria-disabled={!ready}>
          <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
          Compare
        </Link>
      </div>
  );
}

function Toast() {
  const { toast } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className="flex items-center gap-2 rounded-full bg-iris-700 px-4 py-2.5 text-sm font-medium text-white shadow-float"
          >
            <CircleCheck className="h-4 w-4 text-mint-400" aria-hidden="true" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

// Feeds pointer position to any `.spotlight` card under the cursor.
function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function PageTransition() {
  const outlet = useOutlet();
  const { pathname } = useLocation();
  return (
    <motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
      {outlet}
    </motion.div>
  );
}

export default function Layout() {
  useSpotlight();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-card">
        Skip to content
      </a>
      <ScrollToTop />
      <PreLaunchBanner />
      <Header />
      <main id="main" className="flex-1">
        <PageTransition />
      </main>
      <Footer />
      <CompareTray />
      <Toast />
    </div>
  );
}
