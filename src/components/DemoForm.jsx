import { useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleCheck } from "lucide-react";
import { useStore } from "../lib/store";

// Validates input and saves it to this browser only. Replace `addSubmission`
// with a real API call once a backend exists.
export default function DemoForm({ type, fields, submitLabel, successTitle, successText, initial = {} }) {
  const { addSubmission } = useStore();
  const blank = () => Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? (f.type === "checkbox" ? false : "")]));
  const [values, setValues] = useState(blank);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="card relative flex animate-fade-up flex-col items-center overflow-hidden p-12 text-center">
        <div className="bg-dots mask-radial pointer-events-none absolute inset-0 opacity-60" />
        <span className="relative inline-flex h-16 w-16 items-center justify-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-mint-300" />
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-mint-50 text-mint-600 ring-1 ring-mint-100">
            <CircleCheck className="h-7 w-7" aria-hidden="true" />
          </span>
        </span>
        <h2 className="relative mt-6 text-2xl font-semibold">{successTitle}</h2>
        <p className="relative mt-2 max-w-md text-sm leading-6 text-ink-500">{successText}</p>
        <p className="relative mt-5 rounded-full bg-ember-50 px-4 py-1.5 text-xs text-ember-700 ring-1 ring-ember-100">Pre-launch: saved in your browser only. Nobody has received it.</p>
        <button
          type="button"
          className="btn-secondary relative mt-7"
          onClick={() => {
            setDone(false);
            setValues(Object.fromEntries(fields.map((f) => [f.name, f.type === "checkbox" ? false : ""])));
          }}
        >
          Submit another
        </button>
      </div>
    );
  }

  const set = (name, v) => setValues((s) => ({ ...s, [name]: v }));

  return (
    <form
      className="card space-y-6 p-6 sm:p-9"
      onSubmit={(e) => {
        e.preventDefault();
        addSubmission(type, values);
        setDone(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${type}-${f.name}`;
          const span = f.full || f.type === "textarea" || f.type === "checkbox" ? "sm:col-span-2" : "";
          if (f.type === "checkbox") {
            const on = values[f.name];
            return (
              <label key={f.name} htmlFor={id} className={`flex cursor-pointer items-start gap-3 rounded-xl bg-ink-50/70 p-4 text-sm text-ink-700 ${span}`}>
                <input id={id} type="checkbox" required={f.required} checked={on} onChange={(e) => set(f.name, e.target.checked)} className="peer sr-only" />
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-iris-400 ${on ? "border-iris-600 bg-iris-600" : "border-ink-300 bg-white"}`}>
                  {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} aria-hidden="true" />}
                </span>
                {f.label}
              </label>
            );
          }
          return (
            <div key={f.name} className={span}>
              <label htmlFor={id} className="label">
                {f.label} {f.required && <span className="text-iris-600">*</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea id={id} rows={5} required={f.required} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} placeholder={f.placeholder} className="input resize-y" />
              ) : f.type === "select" ? (
                <div className="relative">
                  <select id={id} required={f.required} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} className="input cursor-pointer appearance-none pr-10">
                    <option value="">Select…</option>
                    {f.options.map((o) => (
                      <option key={o.value ?? o} value={o.value ?? o}>
                        {o.label ?? o}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
                </div>
              ) : (
                <input id={id} type={f.type ?? "text"} required={f.required} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} placeholder={f.placeholder} className="input" />
              )}
              {f.hint && <p className="mt-1.5 text-xs text-ink-400">{f.hint}</p>}
            </div>
          );
        })}
      </div>
      <div className="flex flex-col gap-4 border-t border-ink-150 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-400">Pre-launch: kept in this browser and not sent to us.</p>
        <button type="submit" className="btn-primary px-7 py-3">
          {submitLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
