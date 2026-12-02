import CATALOG from "./catalog.json";
import { COPY } from "./productCopy";
import { CATEGORIES, categoryBySlug } from "./categories";

// Facts (pricing, plans, platforms, sizes, features) come from vendors' public
// information and have NOT been verified with the vendors. Copy is TripCore's own.
const EDITORS_PICKS = ["hubspot-crm", "asana", "notion", "xero", "shopify", "zendesk", "slack", "gusto", "tableau"];
const TRENDING = ["notion", "clickup", "n8n", "supabase", "intercom", "apollo-io", "monday-com", "make", "klaviyo", "webflow", "1password", "zapier", "hubspot-crm", "datadog"];
const NEW_ADDITIONS = ["n8n", "supabase", "make", "tidio", "terraform", "mongodb-atlas", "looker-studio", "amplitude", "mixpanel", "cin7", "workable", "brevo"];
const BROKEN_PLANS = new Set(["clickup"]);

export const PRODUCTS = CATALOG.map((p, i) => {
  const [tagline, description, bestFor, strengths, limitations] = COPY[p.slug];
  return {
    ...p,
    plans: BROKEN_PLANS.has(p.slug) ? [] : p.plans,
    tagline,
    description,
    bestFor,
    strengths,
    limitations,
    editorsPick: EDITORS_PICKS.includes(p.slug),
    trending: TRENDING.includes(p.slug),
    isNew: NEW_ADDITIONS.includes(p.slug),
    order: i,
    vendorSlug: p.vendor.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  };
});

const BY_SLUG = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));
export const productBySlug = (slug) => BY_SLUG[slug];
export const productsInCategory = (slug) => PRODUCTS.filter((p) => p.categories.includes(slug));
export const productsInIndustry = (slug) => PRODUCTS.filter((p) => p.industries.includes(slug));

// Feature filters per category: every feature any product in it lists.
export const featuresForCategory = (slug) => [...new Set(productsInCategory(slug).flatMap((p) => p.features))].sort();

export const VENDORS = Object.values(
  PRODUCTS.reduce((acc, p) => {
    acc[p.vendorSlug] ??= { slug: p.vendorSlug, name: p.vendor, products: [] };
    acc[p.vendorSlug].products.push(p.slug);
    return acc;
  }, {})
);

export const alternativesFor = (product, limit = 6) => {
  const score = (o) =>
    o.categories.filter((c) => product.categories.includes(c)).length * 100 +
    (o.pricingModel === product.pricingModel ? 10 : 0) +
    o.features.filter((f) => product.features.includes(f)).length * 4 +
    o.sizes.filter((s) => product.sizes.includes(s)).length;
  const group = categoryBySlug(product.category).group;
  return PRODUCTS.filter((o) => o.slug !== product.slug && (o.categories.some((c) => product.categories.includes(c)) || categoryBySlug(o.category).group === group))
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
};

export const STATS = {
  products: PRODUCTS.length,
  vendors: VENDORS.length,
  categories: CATEGORIES.length,
  freePlans: PRODUCTS.filter((p) => p.freePlan).length,
};

export const POPULAR_COMPARISONS = [
  ["hubspot-crm", "zoho-crm", "salesforce-sales-cloud"],
  ["asana", "monday-com", "clickup"],
  ["quickbooks-online", "xero", "freshbooks"],
  ["slack", "microsoft-teams"],
  ["zendesk", "freshdesk", "intercom"],
  ["shopify", "woocommerce"],
  ["zapier", "make", "n8n"],
  ["tableau", "microsoft-power-bi", "looker-studio"],
];
