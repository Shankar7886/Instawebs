import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Calculator, Users } from "lucide-react";

const PER_SEAT = /^\$([\d,.]+)\/(seat|user|agent|employee)\/mo$/;

function AnimatedNumber({ value, prefix = "$" }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `${prefix}${Math.round(v).toLocaleString("en-US")}`);
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] });
    return c.stop;
  }, [value, mv]);
  return <motion.span>{text}</motion.span>;
}

// Seat-based cost estimate from the vendor's listed per-seat plan prices.
export function PricingCalculator({ product }) {
  const plans = product.plans
    .map((pl) => {
      const m = pl.price.match(PER_SEAT);
      return m ? { name: pl.name, price: parseFloat(m[1].replace(/,/g, "")), unit: m[2] } : null;
    })
    .filter(Boolean);
  const [planName, setPlanName] = useState(plans[0]?.name);
  const [seats, setSeats] = useState(10);
  if (plans.length === 0) return null;
  const plan = plans.find((p) => p.name === planName) ?? plans[0];
  const monthly = plan.price * seats;
  const pct = ((seats - 1) / 99) * 100;

  return (
    <div className="card mt-6 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-ink-100 bg-ink-50/60 px-5 py-3">
        <Calculator className="h-4 w-4 text-iris-600" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink-950">Cost estimator</p>
        <span className="ml-auto text-xs text-ink-400">List prices, before tax</span>
      </div>
      <div className="grid gap-6 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Plan">
            {plans.map((pl) => (
              <button
                key={pl.name}
                type="button"
                role="radio"
                aria-checked={pl.name === plan.name}
                onClick={() => setPlanName(pl.name)}
                className="relative rounded-full px-3.5 py-1.5 text-sm"
              >
                {pl.name === plan.name && <motion.span layoutId="calc-plan" className="absolute inset-0 rounded-full bg-iris-700" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className={`relative ${pl.name === plan.name ? "text-white" : "text-ink-600 hover:text-ink-950"}`}>
                  {pl.name} · ${pl.price}
                </span>
              </button>
            ))}
          </div>
          <div>
            <label htmlFor="seats" className="mb-3 flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-ink-600">
                <Users className="h-4 w-4 text-ink-400" aria-hidden="true" /> Team size
              </span>
              <span className="rounded-full bg-iris-50 px-2.5 py-0.5 text-sm font-semibold tabular-nums text-iris-700 ring-1 ring-iris-100">
                {seats} {plan.unit}
                {seats === 1 ? "" : "s"}
              </span>
            </label>
            <input
              id="seats"
              type="range"
              min="1"
              max="100"
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="range w-full"
              style={{ "--pct": `${pct}%` }}
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-ink-400">
              <span>1</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-iris-50 to-aqua-50 p-5 text-ink-950 ring-1 ring-iris-100 sm:w-56">
          <p className="text-xs text-ink-400">Estimated per month</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
            <AnimatedNumber value={monthly} />
          </p>
          <div className="my-3 h-px bg-iris-100" />
          <p className="text-xs text-ink-400">Per year</p>
          <p className="mt-0.5 text-lg font-medium tabular-nums text-ink-700">
            <AnimatedNumber value={monthly * 12} />
          </p>
        </div>
      </div>
    </div>
  );
}

// Ring chart: share of the category's known features this product lists.
export function FeatureCoverage({ have, total, average }) {
  const pct = total ? have / total : 0;
  const avgPct = total ? average / total : 0;
  const R = 38;
  const C = 2 * Math.PI * R;
  return (
    <div className="card flex items-center gap-5 p-5">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90" aria-hidden="true">
          <defs>
            <linearGradient id="cov" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0f766e" />
              <stop offset="1" stopColor="#c3a072" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r={R} fill="none" stroke="#eeeef3" strokeWidth="9" />
          <motion.circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke="url(#cov)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={C}
            initial={{ strokeDashoffset: C }}
            whileInView={{ strokeDashoffset: C * (1 - pct) }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
          />
          <line x1="50" y1="3" x2="50" y2="17" stroke="#1a2124" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${avgPct * 360} 50 50)`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-ink-950">{Math.round(pct * 100)}%</span>
        </div>
      </div>
      <div className="text-sm">
        <p className="font-semibold text-ink-950">Feature coverage</p>
        <p className="mt-1 leading-6 text-ink-500">
          Lists <span className="font-medium text-ink-900">{have}</span> of the {total} features seen across this category. Category average: <span className="font-medium text-ink-900">{average.toFixed(1)}</span>, shown by the dark tick on the ring.
        </p>
      </div>
    </div>
  );
}
