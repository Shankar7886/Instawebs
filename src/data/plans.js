// Planned vendor plans. Prices are intentionally unset until launch.
export const PLANS = [
  {
    id: "listing",
    name: "Listing",
    price: "Free",
    priceNote: "Always free",
    summary: "Claim your product and keep its facts correct.",
    cta: "Claim a listing",
    to: "/vendors/claim-listing",
  },
  {
    id: "growth",
    name: "Growth",
    price: "To be announced",
    priceNote: "Set at launch",
    summary: "Show buyers more and hear from the ones who are ready.",
    cta: "Register interest",
    to: "/vendors/register?plan=growth",
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "To be announced",
    priceNote: "Set at launch",
    summary: "Manage several products and route requests across teams.",
    cta: "Register interest",
    to: "/vendors/register?plan=enterprise",
  },
];

// Feature matrix: which plans include each capability.
export const PLAN_FEATURES = [
  { name: "Claim and edit your product profile", plans: ["listing", "growth", "enterprise"] },
  { name: "Respond publicly to reviews", plans: ["listing", "growth", "enterprise"] },
  { name: "Fact corrections", detail: "Priority on Growth and above", plans: ["listing", "growth", "enterprise"] },
  { name: "Screenshots, video and media", plans: ["growth", "enterprise"] },
  { name: "Review invitation links", plans: ["growth", "enterprise"] },
  { name: "Demo and contact requests from buyers", plans: ["growth", "enterprise"] },
  { name: "Profile insights", detail: "Views, saves and comparisons", plans: ["growth", "enterprise"] },
  { name: "Multiple products under one vendor", plans: ["enterprise"] },
  { name: "Request routing by region or product", plans: ["enterprise"] },
  { name: "Data export", plans: ["enterprise"] },
  { name: "Sponsored placements", detail: "Always labelled 'Sponsored'", plans: ["enterprise"] },
];

export const NOT_FOR_SALE = [
  { title: "A higher ranking", text: "Editorial order and search results never depend on a vendor's plan." },
  { title: "Better ratings", text: "Ratings come only from verified reviews. Vendors can't remove or edit them." },
  { title: "Hidden competitors", text: "No plan removes other products from your profile or your category." },
  { title: "Unlabelled ads", text: "Paid placements always carry a visible 'Sponsored' label." },
];

export const PRICING_FAQ = [
  { q: "Why are there no prices yet?", a: "We haven't set them. We'll publish prices before anything can be bought, and early registrants hear first." },
  { q: "Will a basic listing stay free?", a: "Yes. Every product can be listed and claimed without paying, now and after launch." },
  { q: "Does paying improve my position?", a: "No. Paid plans add tools for presenting your product and handling buyer requests. They don't change rankings or ratings." },
  { q: "Can I buy a plan today?", a: "No. Nothing is for sale before launch. You can register interest or prepare a listing claim." },
  { q: "Will you take a commission on sales?", a: "No. Buyers deal with vendors directly, and we don't charge commission on deals." },
];
