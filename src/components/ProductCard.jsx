import { Link } from "react-router-dom";
import { ArrowUpRight, Bookmark, BookmarkCheck, Check, GitCompareArrows, Sparkles } from "lucide-react";
import { categoryBySlug } from "../data/categories";
import { useStore } from "../lib/store";
import { priceLabel, priceUnit } from "../lib/format";
import { Badge, ProductMark } from "./ui";

export function SaveButton({ slug, compact = false }) {
  const { isSaved, toggleSaved } = useStore();
  const saved = isSaved(slug);
  const IconCmp = saved ? BookmarkCheck : Bookmark;
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => toggleSaved(slug)}
        aria-pressed={saved}
        aria-label={saved ? "Remove from shortlist" : "Save to shortlist"}
        title={saved ? "Remove from shortlist" : "Save to shortlist"}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all ${saved ? "border-iris-200 bg-iris-50 text-iris-600" : "border-ink-150 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-950"}`}
      >
        <IconCmp className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }
  return (
    <button type="button" onClick={() => toggleSaved(slug)} aria-pressed={saved} className={saved ? "btn-secondary border-iris-200 bg-iris-50 text-iris-600" : "btn-secondary"}>
      <IconCmp className="h-4 w-4" aria-hidden="true" />
      {saved ? "Saved" : "Save"}
    </button>
  );
}

export function CompareButton({ slug, compact = false }) {
  const { isComparing, toggleCompare } = useStore();
  const on = isComparing(slug);
  const IconCmp = on ? Check : GitCompareArrows;
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        aria-pressed={on}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${on ? "bg-iris-700 text-white" : "border border-ink-150 text-ink-600 hover:border-ink-300 hover:text-ink-950"}`}
      >
        <IconCmp className="h-3.5 w-3.5" aria-hidden="true" />
        {on ? "Added" : "Compare"}
      </button>
    );
  }
  return (
    <button type="button" onClick={() => toggleCompare(slug)} aria-pressed={on} className={on ? "btn bg-iris-700 text-white" : "btn-secondary"}>
      <IconCmp className="h-4 w-4" aria-hidden="true" />
      {on ? "In comparison" : "Compare"}
    </button>
  );
}

export default function ProductCard({ product, showCategory = true }) {
  const category = categoryBySlug(product.category);
  return (
    <article className="spotlight card card-hover group flex h-full flex-col p-5" style={{ "--brand": product.brandColor }}>
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-[0.18]"
        style={{ background: product.brandColor }}
        aria-hidden="true"
      />
      <div className="relative flex items-start gap-4">
        <ProductMark product={product} />
        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="flex items-center gap-1.5 text-[15px] font-semibold leading-snug">
            <Link to={`/software/${product.slug}`} className="truncate after:absolute after:inset-0 after:rounded-2xl focus:outline-none">
              {product.name}
            </Link>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-ink-400 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
          </h3>
          <p className="truncate text-xs text-ink-400">by {product.vendor}</p>
        </div>
        <div className="relative z-10">
          <SaveButton slug={product.slug} compact />
        </div>
      </div>

      <p className="relative mt-4 line-clamp-2 text-sm leading-6 text-ink-600">{product.tagline}</p>

      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {product.editorsPick && (
          <Badge tone="ember">
            <Sparkles className="h-3 w-3" aria-hidden="true" /> Editor's pick
          </Badge>
        )}
        {showCategory && <Badge>{category.name}</Badge>}
        {product.freePlan && <Badge tone="mint">Free plan</Badge>}
        {product.freeTrial && <Badge tone="aqua">Free trial</Badge>}
      </div>

      <div className="relative mt-auto pt-5">
        <div className="flex items-end justify-between gap-3 border-t border-ink-150 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-400">Starting at</p>
            <p className="mt-0.5 text-base font-semibold text-ink-950">
              {priceLabel(product)}
              {priceUnit(product) && <span className="ml-0.5 text-xs font-normal text-ink-500">{priceUnit(product)}</span>}
            </p>
          </div>
          <div className="relative z-10">
            <CompareButton slug={product.slug} compact />
          </div>
        </div>
      </div>
    </article>
  );
}
