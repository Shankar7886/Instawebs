import { PRICING_MODELS, DEPLOYMENTS, COMPANY_SIZES } from "../data/industries";

export const pricingModelName = (id) => PRICING_MODELS.find((m) => m.id === id)?.name ?? id;
export const deploymentName = (id) => DEPLOYMENTS.find((d) => d.id === id)?.name ?? id;
export const sizeName = (id) => COMPANY_SIZES.find((s) => s.id === id)?.name ?? id;

export const priceLabel = (p) => {
  if (p.startingPrice) return p.startingPrice;
  if (p.pricingModel === "quote") return "On request";
  if (p.freePlan || p.pricingModel === "free") return "Free";
  return "See vendor";
};

export const priceUnit = (p) => (p.startingPrice ? p.priceUnit : "");

export const formatDate = (iso) =>
  new Date(iso + (iso.length === 10 ? "T00:00:00" : "")).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const initials = (name) =>
  name
    .replace(/\.(io|com|ai)$/i, "")
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
